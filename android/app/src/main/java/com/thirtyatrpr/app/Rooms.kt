@file:OptIn(ExperimentalLayoutApi::class)

package com.thirtyatrpr.app

import android.content.Intent
import android.net.Uri
import androidx.activity.compose.PredictiveBackHandler
import androidx.compose.animation.AnimatedContent
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.slideInHorizontally
import androidx.compose.animation.slideOutHorizontally
import androidx.compose.animation.togetherWith
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.gestures.Orientation
import androidx.compose.foundation.gestures.detectHorizontalDragGestures
import androidx.compose.foundation.gestures.draggable
import androidx.compose.foundation.gestures.rememberDraggableState
import androidx.compose.foundation.horizontalScroll
import androidx.compose.ui.focus.onFocusChanged
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsPressedAsState
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyListScope
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.text.BasicText
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.draw.drawWithContent
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.focus.focusRequester
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.BlendMode
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.CompositingStrategy
import androidx.compose.ui.graphics.ImageBitmap
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.lerp
import androidx.compose.ui.graphics.luminance
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.input.nestedscroll.NestedScrollConnection
import androidx.compose.ui.input.nestedscroll.NestedScrollSource
import androidx.compose.ui.input.nestedscroll.nestedScroll
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.selected
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.semantics.toggleableState
import androidx.compose.ui.state.ToggleableState
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardCapitalization
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.IntOffset
import androidx.compose.ui.unit.Velocity
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import java.time.LocalDate
import java.time.YearMonth
import java.time.format.DateTimeFormatter
import java.util.Locale
import kotlin.math.abs
import kotlin.math.roundToInt
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import org.json.JSONObject
import androidx.compose.foundation.lazy.LazyListState

private const val FROM = 480; private const val TILL = 1260
private fun objects(s: String): List<JSONObject> = runCatching { val a = org.json.JSONArray(s); (0 until a.length()).map { a.getJSONObject(it) } }.getOrDefault(emptyList())

/** A room's day: what is booked, and in green how long it stays free from [t]. */
@Composable private fun RoomBar(b: List<Pair<Int, Int>>, t: Int?, h: Dp = 17.dp) { val look = LocalLook.current; val busy = if (look.dark) Color(0xFFB9503F) else Color(0xFFD1604C)
    Box(Modifier.fillMaxWidth().height(h).clip(rememberNotch(if (h > 12.dp) 3.dp else 2.dp)).background(look.rail).drawBehind {
        fun x(m: Int) = (m.coerceIn(FROM, TILL) - FROM) / (TILL - FROM).toFloat() * size.width
        if (t != null && b.none { t >= it.first && t < it.second }) { val e = b.filter { it.first > t }.minOfOrNull { it.first } ?: TILL; drawRect(Color(0xFF3FA455), Offset(x(t), 0f), Size(x(e) - x(t), size.height)) }
        b.forEach { (s, e) -> drawRect(busy, Offset(x(s) + 1f, 0f), Size((x(e) - x(s) - 2f).coerceAtLeast(0f), size.height)); drawRect(Color(0x33FFFFFF), Offset(x(s) + 1f, 0f), Size((x(e) - x(s) - 2f).coerceAtLeast(0f), 3.dp.toPx())) }
        if (t != null && t in FROM..TILL) drawRect(look.ink, Offset(x(t) - 1.5.dp.toPx(), 0f), Size(3.dp.toPx(), size.height))
    }) }
@Composable private fun Hours() = Row(Modifier.fillMaxWidth().padding(top = 2.dp), Arrangement.SpaceBetween) { listOf("8 AM", "11", "2 PM", "5", "9 PM").forEach { Plain(it, 11.sp, LocalLook.current.soft, 600) } }

private class Hall(val o: JSONObject) { val k: String = o.getString("k"); val name: String = o.getString("name"); val sub: String = o.getString("sub"); val at: String = o.getString("at"); val b = o.list("b"); val bar = b.map { it.getInt("s") to it.getInt("e") }
    fun now(t: Int) = b.firstOrNull { t >= it.getInt("s") && t < it.getInt("e") }; fun next(t: Int) = b.firstOrNull { it.getInt("s") > t }
    fun say(t: Int): String { fun what(x: JSONObject, m: Int?) = x.list("l").let { l -> (if (m == null) l.first() else l.firstOrNull { m >= it.getInt("s") && m < it.getInt("e") } ?: l.first()).let { it.getString("code") + " for " + it.getString("who") } }
        val on = now(t); if (on != null) return what(on, t) + ", till " + time(on.getInt("e")); val n = next(t) ?: return "Free for the rest of the day"; return "Free till " + time(n.getInt("s")) + ", then " + what(n, null) } }

/* ================= free rooms ================= */
@Composable fun Rooms(act: MainActivity, day: Day, link: NestedScrollConnection, box: ColumnScope, calendar: () -> Unit) = with(box) {
    val p = act.panes["rooms"]; val d = p?.d; val look = LocalLook.current; val asked = d?.optString("q").orEmpty(); var q by remember(asked) { mutableStateOf(asked) }; var every by remember { mutableStateOf(asked.isNotEmpty()) }; var byName by remember { mutableStateOf(false) }; var open by remember { mutableStateOf("") }; var top by remember { mutableStateOf<List<JSONObject>?>(null) }
    val rooms = remember(p) { d?.list("all").orEmpty().map(::Hall) }; val t = day.t
    SheetList(act, link) {
        if (d == null) return@SheetList
        if (d.getString("text").isNotEmpty()) { item { Pixel("Not yet", 27.sp); Plain(d.getString("text"), color = look.soft) }; return@SheetList }
        d.optJSONObject("halls")?.let { h -> item(key = "halls") { Pixel("Halls open for self-study", 27.sp); Plain("Until ${h.getString("till")}. A class booked in the hall comes first.", color = look.soft, modifier = Modifier.padding(bottom = 9.dp)); h.list("all").forEach { StudyHall(it) }; Heading("Free rooms") } }
        item(key = "when") { DayBar(act, day, 1, calendar); Row(Modifier.padding(top = 10.dp, bottom = 4.dp), Arrangement.spacedBy(10.dp), Alignment.CenterVertically) { Pixel(if (day.live) "Now, " + time(t) else "At " + time(t), 25.sp, modifier = Modifier.weight(1f)); if (!day.live) BlockButton("Now", size = 17.sp, pad = PaddingValues(12.dp, 6.dp, 12.dp, 10.dp)) { act.js("now()") } }; Track(act, day); Spacer(Modifier.height(12.dp)) }
        item(key = "find") { Field(q, "SRC-107, M3, lab", Modifier.onFocusChanged { if (it.isFocused) act.high++ }, one = true, plain = true) { q = it }; Spacer(Modifier.height(9.dp))
            Row(Modifier.fillMaxWidth(), Arrangement.spacedBy(9.dp)) { Choice(listOf("free" to "Free", "all" to "All rooms"), if (every) "all" else "free", Modifier.weight(1.1f)) { every = it == "all" }; Choice(listOf("long" to "Longest", "name" to "A to Z"), if (byName) "name" else "long", Modifier.weight(1f)) { byName = it == "name" } } }
        if (d.getString("wait").isNotEmpty()) item { Plain(d.getString("wait"), 13.sp, look.soft, modifier = Modifier.padding(top = 10.dp)) }
        val free = rooms.count { it.now(t) == null }; fun flat(s: String) = s.lowercase().filter { it.isLetterOrDigit() }
        var l = if (q.isNotBlank()) rooms.filter { flat(it.name + it.k + it.sub).contains(flat(q)) } else if (every) rooms else rooms.filter { it.now(t) == null }
        if (!byName) l = l.sortedWith(compareBy({ it.now(t) != null }, { r -> r.now(t)?.getInt("e") ?: -(r.next(t)?.getInt("s") ?: 9999) }))
        item(key = "count") { Plain(if (q.isNotBlank()) (if (l.isEmpty()) "No room matches that." else "") else "$free of ${rooms.size} rooms are free", 14.sp, look.soft, 600, Modifier.padding(top = 11.dp, bottom = 9.dp)) }
        itemsIndexed(l, key = { _, r -> r.k }) { _, r -> Room(act, r, t, open == r.k || l.size == 1, day) { open = if (open == r.k) "" else r.k } }
        if (q.isBlank()) item(key = "busiest") { Spacer(Modifier.height(10.dp)); BlockButton(if (top == null) "Busiest rooms this week" else "Hide the busiest rooms", size = 18.sp, fill = look.trayFrame) { if (top == null) act.js("busiest()") { top = objects(it) } else top = null }
            top?.let { x -> Column(Modifier.padding(top = 12.dp), Arrangement.spacedBy(7.dp)) { val m = (x.maxOfOrNull { it.getInt("m") } ?: 1).toFloat(); x.forEach { r -> Row(Modifier.fillMaxWidth(), Arrangement.spacedBy(10.dp), Alignment.CenterVertically) { Plain(r.getString("name"), 13.5.sp, weight = 700, modifier = Modifier.width(92.dp), maxLines = 1); Box(Modifier.weight(1f).height(15.dp).clip(rememberNotch(3.dp)).background(look.rail)) { Box(Modifier.fillMaxHeight().fillMaxWidth(r.getInt("m") / m).background(Color(0xFFD1604C))) }; Plain(long(r.getInt("m")), 13.sp, look.soft, modifier = Modifier.width(74.dp)) } } } } }
    }
}
@Composable private fun StudyHall(h: JSONObject) { val look = LocalLook.current; var open by remember { mutableStateOf(false) }
    Column(Modifier.fillMaxWidth().padding(bottom = 7.dp).press(sink = 1.dp) { open = !open }.clip(rememberNotch(5.dp)).background(look.well2).padding(14.dp, 10.dp, 14.dp, 12.dp)) {
        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(10.dp)) { Pixel(h.getString("name"), 22.sp, modifier = Modifier.weight(1f)); Tag(h.getString("say"), if (h.getBoolean("open")) Color(0xFF2F9A44) else look.rail, if (h.getBoolean("open")) Color.White else look.ink) }
        AnimatedVisibility(open) { Column(Modifier.padding(top = 8.dp)) { h.list("week").forEach { Row { Plain(it.getString("day"), 13.sp, look.soft, 600, Modifier.width(86.dp)); Plain(it.getString("say"), 13.sp) } } } }
    } }
@Composable private fun Room(act: MainActivity, r: Hall, t: Int, open: Boolean, day: Day, flip: () -> Unit) {
    val look = LocalLook.current; val on = r.now(t); var week by remember(r.k, day.iso) { mutableStateOf<List<JSONObject>>(emptyList()) }
    LaunchedEffect(open, day.iso) { if (open) act.js("week(${JSONObject.quote(r.k)})") { week = objects(it) } }
    Column(Modifier.fillMaxWidth().padding(bottom = 9.dp).press(sink = 2.dp, label = if (open) "Close" else "See the room's day", onClick = flip).clip(rememberNotch(5.dp)).background(look.well2).padding(14.dp, 10.dp, 14.dp, 10.dp)) {
        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(10.dp)) { Pixel(r.name, 23.sp, modifier = Modifier.weight(1f)); if (on == null) Tag("Free", Color(0xFF2F9A44), Color.White) else Tag("Busy", Color(0xFFC02414), Color.White) }
        if (r.sub.isNotEmpty()) Plain(r.sub, 13.sp, look.soft, maxLines = if (open) 4 else 1); Plain(r.say(t), 14.sp, weight = 600, modifier = Modifier.padding(top = 2.dp, bottom = 7.dp)); RoomBar(r.bar, t); Hours()
        AnimatedVisibility(open) { Column(Modifier.padding(top = 10.dp)) {
            val l = r.b.flatMap { it.list("l") }; if (l.isEmpty()) Plain("Nothing booked this day.", color = look.soft)
            l.forEach { x -> Row(Modifier.padding(bottom = 7.dp), Arrangement.spacedBy(10.dp)) { Plain(time(x.getInt("s")) + "\n" + time(x.getInt("e")), 13.sp, look.soft, 600, Modifier.width(66.dp)); Column { Plain(listOf(x.getString("code"), x.getString("title")).filter { it.isNotEmpty() }.joinToString("  "), 14.5.sp, weight = 700); Plain(x.getString("who").replaceFirstChar { it.uppercase() } + if (x.getString("moved").isNotEmpty()) ", moved from " + x.getString("moved") else "", 13.sp, look.soft) } } }
            if (week.isNotEmpty()) { Pixel("The days after", 20.sp, modifier = Modifier.padding(top = 6.dp, bottom = 6.dp)); week.forEach { w -> Row(Modifier.padding(bottom = 6.dp), verticalAlignment = Alignment.CenterVertically) { Plain(w.getString("day"), 12.5.sp, look.soft, 600, Modifier.width(80.dp)); RoomBar(w.list("b").map { it.getInt("s") to it.getInt("e") }, null, 11.dp) } } }
            if (r.at.isNotEmpty()) { Spacer(Modifier.height(8.dp)); BlockButton("Show it on the map", size = 18.sp) { act.js("show('${r.at}')") }; Spacer(Modifier.height(4.dp)) }
        } }
    }
}

/* ================= picking a group of students ================= */
private var sets by mutableStateOf<List<JSONObject>>(emptyList())
@Composable private fun WhoBar(w: JSONObject, picking: Boolean, set: (Boolean) -> Unit) { val look = LocalLook.current; val n = w.getInt("n")
    Row(Modifier.fillMaxWidth().clip(rememberNotch(5.dp)).background(look.well2).padding(14.dp, 9.dp, 10.dp, 11.dp), Arrangement.spacedBy(10.dp), Alignment.CenterVertically) {
        Column(Modifier.weight(1f)) { Pixel(if (n == 0) "Whose day?" else w.getString("name"), 24.sp, maxLines = 2); Plain(if (n == 0) "Pick a division, a branch, a lab batch" else if (n == 1) "1 student" else "$n students", 13.5.sp, look.soft) }
        if (n > 0) BlockButton(if (picking) "Done" else "Change", size = 18.sp, fill = if (picking) look.btn else look.trayFrame) { set(!picking) }
    } }
private fun LazyListScope.picker(act: MainActivity, w: JSONObject, mode: String, setMode: (String) -> Unit, q: String, setQ: (String) -> Unit) {
    val on = w.words("on").toSet(); val part = w.words("part").toSet(); val some = w.getInt("n") > 0
    item(key = "how") { val look = LocalLook.current; LaunchedEffect(Unit) { if (sets.isEmpty()) act.js("sets()") { sets = objects(it) } }
        if (some) { Choice(listOf("add" to "Add", "narrow" to "Keep only", "remove" to "Take out"), mode, Modifier.fillMaxWidth(), pick = setMode)
            Plain(when (mode) { "add" -> "Tap groups to add them. Tap a gold one to take it out."; "narrow" -> "Tap a group to keep only the students who are also in it."; else -> "Tap a group to take its students out." }, 13.sp, look.soft, modifier = Modifier.padding(top = 7.dp, bottom = 9.dp))
            Row(Modifier.padding(bottom = 10.dp), Arrangement.spacedBy(8.dp)) { if (w.getBoolean("undo")) BlockButton("Undo", size = 17.sp, fill = look.trayFrame) { act.js("who('undo')") }; BlockButton("Clear", size = 17.sp, fill = look.trayFrame) { act.js("who('clear')") } } }
        Field(q, "Find a group: CSE, G4, HS110, NSO", one = true, plain = true, set = setQ) }
    if (q.isBlank()) listOf("less" to "Part of this", "more" to "Wider than this").forEach { (k, name) -> val l = w.list(k); if (l.isNotEmpty()) item(key = k) { Pixel(name, 21.sp, modifier = Modifier.padding(top = 15.dp, bottom = 7.dp)); FlowRow(horizontalArrangement = Arrangement.spacedBy(6.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) { l.forEach { u -> Chip(u, 0f) { act.js("who('set',${JSONObject.quote(u.getString("id"))})") } } } } }
    sets.forEach { s -> val l = s.list("all").filter { u -> q.isBlank() || q.lowercase().trim() in (u.getString("name") + " " + u.getString("sub") + " " + s.getString("title")).lowercase() }
        if (l.isNotEmpty()) item(key = "set " + s.getString("title")) { if (s.getString("title").isEmpty()) Spacer(Modifier.height(14.dp)) else Pixel(s.getString("title"), 21.sp, modifier = Modifier.padding(top = 15.dp, bottom = if (s.getString("hint").isEmpty()) 7.dp else 0.dp)); if (s.getString("hint").isNotEmpty()) Plain(s.getString("hint"), 13.sp, LocalLook.current.soft, modifier = Modifier.padding(bottom = 7.dp))
            FlowRow(horizontalArrangement = Arrangement.spacedBy(6.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) { l.forEach { u -> val id = u.getString("id"); Chip(u, if (id in on) 1f else if (id in part) .3f else 0f) { act.js("who('${if (!some) "set" else if (mode == "add" && id in on) "remove" else mode}',${JSONObject.quote(id)})") } } } } }
}
@Composable private fun Chip(u: JSONObject, on: Float, tap: () -> Unit) { val look = LocalLook.current; val k by animateFloatAsState(on, spring(.8f, 600f), label = "chip"); val ink = lerp(look.ink, Deep, if (k > .6f) 1f else 0f); val sub = u.optString("sub")
    Row(Modifier.semantics { selected = on == 1f }.press(onClick = tap).clip(rememberNotch(4.dp)).background(lerp(look.well, Gold, k.coerceIn(0f, 1f))).lit(Color.Transparent, Color(0x22000000), 0.dp, 4.dp).padding(11.dp, 7.dp, 11.dp, 11.dp), Arrangement.spacedBy(7.dp), Alignment.CenterVertically) {
        Plain(u.getString("name"), 14.5.sp, ink, 700, maxLines = 1); if (sub.isNotEmpty() && sub.length < 30) Plain(sub, 12.sp, ink.copy(alpha = .75f), maxLines = 1); Plain(u.getInt("n").toString(), 12.sp, ink.copy(alpha = .75f), 700) } }

/** The head both screens share: whose day, and the groups to choose from while choosing. False while there is nobody to show. */
@Composable private fun ColumnScope.Group(act: MainActivity, d: JSONObject?, link: NestedScrollConnection, content: LazyListScope.() -> Unit) {
    var picking by remember { mutableStateOf(false) }; var mode by remember { mutableStateOf("add") }; var q by remember { mutableStateOf("") }; val look = LocalLook.current; val w = d?.optJSONObject("who"); val pick = picking || w?.optInt("n") == 0
    LaunchedEffect(w?.optInt("n") == 0) { if (w?.optInt("n") == 0) picking = true }
    if (w != null) Box(Modifier.padding(14.dp, 14.dp, 14.dp, 0.dp)) { WhoBar(w, pick) { picking = it; q = ""; if (it) act.high++ } }
    SheetList(act, link, remember(pick) { LazyListState() }) {
        if (d == null) return@SheetList
        if (pick && w != null) { picker(act, w, mode, { mode = it }, q) { q = it }; return@SheetList }
        if (d.getString("text").isNotEmpty()) { item { if (w == null) Pixel("Not yet", 27.sp); Plain(d.getString("text"), color = look.soft) }; return@SheetList }
        content()
    }
}

/* ================= spectate ================= */
@Composable fun Spectate(act: MainActivity, day: Day, link: NestedScrollConnection, box: ColumnScope, calendar: () -> Unit) = with(box) {
    val d = act.panes["spectate"]?.d; val look = LocalLook.current; var seats by remember { mutableStateOf<List<JSONObject>?>(null) }
    Group(act, d, link) {
        item(key = "days") { DayBar(act, day, 1, calendar); Spacer(Modifier.height(12.dp)) }
        d!!.words("notes").forEach { n -> item { Plain(n, color = look.soft, modifier = Modifier.padding(bottom = 10.dp)) } }
        val free = d.optJSONArray("free").let { a -> (0 until (a?.length() ?: 0)).map { a!!.getJSONArray(it).let { w -> w.getInt(0) to w.getInt(1) } } }
        item(key = "free") { Together(free) }
        val l = d.list("day"); if (l.isEmpty()) item { Plain("Nothing scheduled.", color = look.soft) }
        itemsIndexed(l) { _, x -> Slot(act, x) { i -> act.js("seats(${x.getInt("s")},$i)") { seats = objects(it) } } }
        d.words("contacts").forEach { c -> item { Plain(c, 13.sp, look.soft, modifier = Modifier.padding(top = 8.dp)) } }
    }
    Over(act, seats != null) { Window({ seats = null }) { var q by remember { mutableStateOf("") }; val l = seats.orEmpty().filter { x -> q.isBlank() || listOf("name", "e", "room", "seat").any { x.getString(it).contains(q.trim(), true) } }
        Pixel("Halls and seats", 28.sp); Spacer(Modifier.height(10.dp)); Field(q, "Name, entry number, hall or seat", one = true, plain = true) { q = it }; Spacer(Modifier.height(10.dp))
        if (l.isEmpty()) Plain("No match", color = look.soft); LazyColumn(Modifier.heightIn(max = 380.dp)) { itemsIndexed(l) { _, x -> Row(Modifier.fillMaxWidth().padding(vertical = 5.dp), Arrangement.spacedBy(10.dp)) { Column(Modifier.weight(1f)) { Plain(x.getString("name"), 14.5.sp, weight = 700, maxLines = 1); Plain(x.getString("e"), 12.5.sp, look.soft) }; Column(horizontalAlignment = Alignment.End) { Plain(x.getString("room"), 13.5.sp); Plain(x.getString("seat"), 14.sp, weight = 700) } } } }
        Spacer(Modifier.height(12.dp)); BlockButton("Close", fill = look.trayFrame) { seats = null } } }
}

/* ================= find a time ================= */
@Composable fun FindTime(act: MainActivity, link: NestedScrollConnection, box: ColumnScope) = with(box) {
    val p = act.panes["findtime"]; val d = p?.d; val look = LocalLook.current; var at by remember { mutableStateOf<Pair<String, Int>?>(null) }; var hour by remember { mutableStateOf<JSONObject?>(null) }
    LaunchedEffect(at, p) { val a = at; if (a == null) hour = null else act.js("hour('${a.first}',${a.second})") { hour = runCatching { JSONObject(it) }.getOrNull() } }
    Group(act, d, link) {
        val dur = d!!.getInt("dur"); val slots = d.list("slots")
        item { Setting("How long", "") { Stepper(long(dur), "How long", if (dur > 15) ({ act.js("span('dur',${dur - 15})") }) else null, if (dur < 300) ({ act.js("span('dur',${dur + 15})") }) else null) } }
        item { Setting("Look ahead", "", true) { Choice(listOf("3" to "3 days", "7" to "A week", "14" to "2 weeks", "30" to "30 days"), d.getInt("days").toString(), Modifier.fillMaxWidth()) { act.js("span('days',$it)") } } }
        item { Setting("Only when everyone is free", "") { Flip(d.getBoolean("all"), "Only when everyone is free") { act.js("span('all',${!d.getBoolean("all")})") } } }
        item { Heading("Best times") }
        if (slots.isEmpty()) item { Plain("No time fits. Try a shorter one, or look further ahead.", color = look.soft) }
        itemsIndexed(slots) { i, s -> val of = s.getInt("of"); val f = s.getInt("free"); val c = if (f == of) Color(0xFF2F9A44) else if (f >= of * .6f) Gold else Color(0xFFC02414)
            Row(Modifier.fillMaxWidth().padding(bottom = 8.dp).clip(rememberNotch(5.dp)).background(look.well2).padding(14.dp, 9.dp, 12.dp, 11.dp), Arrangement.spacedBy(10.dp), Alignment.CenterVertically) { Column(Modifier.weight(1f)) { Pixel(time(s.getInt("s")) + " to " + time(s.getInt("e")), 22.sp, maxLines = 1); Plain(s.getString("day"), 13.5.sp, look.soft) }; Tag(if (f == of) "All free" else "$f of $of", c, if (c == Gold) Deep else Color.White) } }
        if (slots.isNotEmpty()) item { BlockButton("Share the best times", size = 18.sp) { val who = d.getJSONObject("who").getString("name"); fun say(s: JSONObject) = "${s.getString("day")}, ${time(s.getInt("s"))} to ${time(s.getInt("e"))} (${s.getInt("free")} of ${s.getInt("of")} free)"
            runCatching { act.startActivity(Intent.createChooser(Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, "Times that suit $who:\n" + slots.take(3).joinToString("\n") { say(it) }), null)) } } }
        item { Heading("How busy each hour is"); Row(Modifier.padding(bottom = 10.dp), Arrangement.spacedBy(14.dp)) { listOf(0 to "Free", 50 to "Half are busy", 100 to "All busy").forEach { (v, n) -> Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(6.dp)) { Box(Modifier.size(13.dp).background(heat(v))); Plain(n, 13.sp, look.soft) } } }
            val h0 = d.getInt("h0"); Row(Modifier.padding(start = 66.dp)) { val n = d.list("strip").firstOrNull()?.optJSONArray("v")?.length() ?: 15; for (h in 0 until n) Plain(((h0 + h - 1) % 12 + 1).toString(), 10.5.sp, look.soft, 600, Modifier.weight(1f), 1, TextAlign.Center) } }
        itemsIndexed(d.list("strip")) { _, r -> Column { Strip(r, d.getInt("h0"), at) { at = if (at == it) null else it }; if (at?.first == r.getString("iso")) hour?.let { Hour(act, it, at!!) } } }
        val best = d.list("best"); item { Heading("Whole days free"); if (best.isEmpty()) Plain("No day is free for all of them in this stretch.", color = look.soft); best.forEach { Row(Modifier.fillMaxWidth().padding(bottom = 6.dp), Arrangement.spacedBy(10.dp)) { Plain(it.getString("day"), 14.5.sp, weight = 700, modifier = Modifier.weight(1f)); Plain(it.getString("why"), 13.sp, look.soft, modifier = Modifier.weight(1f)) } } }
    }
}
private fun heat(v: Int) = if (v == 0) Color(0xFF3FA455) else if (v <= 50) lerp(Color(0xFFE6DE62), Color(0xFFFFB02E), v / 50f) else lerp(Color(0xFFFFB02E), Color(0xFFC22C1B), (v - 50) / 50f)
@Composable private fun Strip(r: JSONObject, h0: Int, at: Pair<String, Int>?, pick: (Pair<String, Int>) -> Unit) { val look = LocalLook.current; val v = remember(r) { r.getJSONArray("v").let { a -> (0 until a.length()).map { a.getInt(it) } } }; val iso = r.getString("iso")
    Row(Modifier.fillMaxWidth().padding(bottom = 4.dp), verticalAlignment = Alignment.CenterVertically) { Plain(r.getString("day").replace(",", ""), 11.5.sp, look.soft, 600, Modifier.width(66.dp), 1)
        Row(Modifier.weight(1f)) { v.forEachIndexed { i, x -> val on = at == iso to h0 + i; Box(Modifier.weight(1f).height(28.dp).clickable(remember { MutableInteractionSource() }, null, onClickLabel = time((h0 + i) * 60) + ", $x% busy") { pick(iso to h0 + i) }.padding(1.dp).background(if (on) look.ink else Color.Transparent).padding(if (on) 2.5.dp else 0.dp).background(heat(x))) } } } }
@Composable private fun Hour(act: MainActivity, h: JSONObject, at: Pair<String, Int>) { val look = LocalLook.current; val t = at.second * 60
    Column(Modifier.fillMaxWidth().padding(top = 4.dp, bottom = 10.dp).clip(rememberNotch(5.dp)).background(look.well2).padding(14.dp, 10.dp, 14.dp, 13.dp)) { Pixel(time(t) + " to " + time(t + 60), 22.sp); Plain(h.getString("day") + if (h.getString("meal").isNotEmpty()) ", ${h.getString("meal")} time" else "", 13.5.sp, look.soft); Plain("${h.getInt("free")} of ${h.getInt("of")} are free", 15.sp, weight = 700, modifier = Modifier.padding(top = 4.dp))
        val n = h.getInt("n"); Plain(if (n == 0) "No room is free the whole hour" else "$n rooms are free the whole hour", modifier = Modifier.padding(top = 2.dp, bottom = 8.dp))
        FlowRow(horizontalArrangement = Arrangement.spacedBy(6.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) { h.words("rooms").forEach { r -> Box(Modifier.press { act.js("rooms(${JSONObject.quote(r)},'${at.first}',$t)") }.clip(rememberNotch(3.dp)).background(look.well).padding(10.dp, 5.dp, 10.dp, 7.dp)) { Plain(r, 13.5.sp, weight = 700, maxLines = 1) } }; if (n > 8) Box(Modifier.press { act.js("rooms('','${at.first}',$t)") }.clip(rememberNotch(3.dp)).background(look.trayFrame).padding(10.dp, 5.dp, 10.dp, 7.dp)) { Plain("${n - 8} more", 13.5.sp, Color.White, 700) } } } }

/* ================= courses ================= */
@Composable fun Courses(act: MainActivity, link: NestedScrollConnection, box: ColumnScope) = with(box) {
    val d = act.panes["courses"]?.d; val look = LocalLook.current; var q by remember { mutableStateOf("") }; var mine by remember { mutableStateOf("all") }; val list = rememberLazyListState(); val at = d?.optString("at").orEmpty(); LaunchedEffect(at) { list.scrollToItem(0) }
    SheetList(act, link, list) {
        if (d == null) return@SheetList
        if (d.getString("text").isNotEmpty()) { item { Pixel("Not yet", 27.sp); Plain(d.getString("text"), color = look.soft) }; return@SheetList }
        if (at.isEmpty()) {
            item(key = "q") { Field(q, "Code, name or teacher", Modifier.onFocusChanged { if (it.isFocused) act.high++ }, one = true, plain = true) { q = it }; Spacer(Modifier.height(9.dp)); Choice(listOf("all" to "All", "fresh" to "2026 batch", "other" to "Other batches"), mine, Modifier.fillMaxWidth()) { mine = it }; Spacer(Modifier.height(11.dp)) }
            val l = d.list("all").filter { x -> (mine == "all" || (mine == "fresh") == x.getBoolean("fresh")) && (q.isBlank() || q.trim().lowercase() in (x.getString("code") + " " + x.getString("title") + " " + x.getString("by")).lowercase()) }
            if (l.isEmpty()) item { Plain("No course matches that.", color = look.soft) }
            itemsIndexed(l, key = { _, x -> x.getString("code") }) { _, x -> Column(Modifier.fillMaxWidth().padding(bottom = 8.dp).press(sink = 2.dp) { act.js("open('courses/${x.getString("code")}')") }.clip(rememberNotch(5.dp)).background(look.well2).drawBehind { drawRect(hexed(x), size = Size(7.dp.toPx(), size.height)) }.padding(19.dp, 9.dp, 13.dp, 11.dp)) {
                Row(horizontalArrangement = Arrangement.spacedBy(9.dp), verticalAlignment = Alignment.CenterVertically) { Pixel(x.getString("code"), 22.sp, modifier = Modifier.weight(1f)); if (x.getBoolean("on")) Tag("On now") else Plain(x.getString("tag"), 12.5.sp, look.soft) }; if (x.getString("title").isNotEmpty()) Plain(x.getString("title"), 14.5.sp, weight = 700); if (x.getString("by").isNotEmpty()) Plain(x.getString("by").replace(" | ", ", "), 13.sp, look.soft, maxLines = 1); Plain(x.getString("say"), 13.sp, look.soft) } }
            return@SheetList
        }
        item { Column(Modifier.fillMaxWidth().padding(bottom = 12.dp).clip(rememberNotch(5.dp)).background(deepen(hexed(d), if (look.dark) .56f else .72f)).lit(Color(0x44FFFFFF), Color(0x44000000), 4.dp, 5.dp).padding(15.dp, 12.dp, 15.dp, 17.dp)) { Pixel(at, 31.sp, Color.White); if (d.getString("title").isNotEmpty()) Plain(d.getString("title"), 16.sp, Color.White, 700); if (d.getString("by").isNotEmpty()) Plain(d.getString("by").replace(" | ", ", "), 14.sp, Color.White, modifier = Modifier.padding(top = 3.dp)); Plain(d.getString("tag") + if (d.getInt("n") > 0) ", ${d.getInt("n")} students" else "", 13.5.sp, Color.White, modifier = Modifier.padding(top = 3.dp)) } }
        item { Plain(d.getString("say"), 15.sp, weight = 700, modifier = Modifier.padding(bottom = 12.dp)); Row(Modifier.padding(bottom = 4.dp), Arrangement.spacedBy(9.dp)) { if (d.getInt("takers") > 0) BlockButton("See their day", size = 18.sp) { act.js("takers('$at')") }; BlockButton("Links", size = 18.sp, fill = look.trayFrame) { act.js("open('resources/$at')") } } }
        val w = d.list("week"); if (w.isNotEmpty()) item { Heading("Usual week"); w.forEach { x -> Row(Modifier.padding(bottom = 6.dp), Arrangement.spacedBy(10.dp)) { Plain(x.getString("day"), 14.sp, weight = 700, modifier = Modifier.width(36.dp)); Plain(time(x.getInt("s")), 14.sp, modifier = Modifier.width(70.dp)); Plain(listOf(x.getString("kind").replaceFirstChar { it.uppercase() }, x.getString("where")).filter { it.isNotEmpty() }.joinToString(", "), 14.sp, look.soft, modifier = Modifier.weight(1f)) } } }
        val days = d.list("days"); item { Heading("Next 7 days"); if (days.isEmpty()) Plain("No sessions in the next 7 days.", color = look.soft) }
        itemsIndexed(days) { _, x -> Column { Pixel(x.getString("day"), 21.sp, modifier = Modifier.padding(bottom = 6.dp)); x.list("l").forEach { s -> val room = s.getString("room")
            Column(Modifier.fillMaxWidth().padding(bottom = 7.dp).then(if (room.isEmpty()) Modifier else Modifier.press(sink = 2.dp, label = "Open $room") { act.js("rooms(${JSONObject.quote(room)},'${x.getString("iso")}',${s.getInt("s")})") }).clip(rememberNotch(5.dp)).background(look.well2).padding(14.dp, 9.dp, 14.dp, 11.dp)) { Row(horizontalArrangement = Arrangement.spacedBy(9.dp), verticalAlignment = Alignment.CenterVertically) { Plain(time(s.getInt("s")) + " to " + time(s.getInt("e")), 14.5.sp, weight = 700, modifier = Modifier.weight(1f)); if (s.getString("tag").isNotEmpty()) Tag(s.getString("tag")) }
                Plain(listOf(s.getString("title"), s.getString("where"), s.getString("who")).filter { it.isNotEmpty() }.joinToString(", "), 13.5.sp, look.soft); if (s.getString("moved").isNotEmpty()) Plain("Moved from " + s.getString("moved"), 13.sp, weight = 700); if (s.getString("note").isNotEmpty()) Plain(s.getString("note"), 13.sp) } }; Spacer(Modifier.height(6.dp)) } }
    }
}
private fun hexed(x: JSONObject) = hex(x.getString("c"))
