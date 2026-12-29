@file:OptIn(ExperimentalLayoutApi::class)

package com.thirtyatrpr.app

import android.content.Intent
import android.net.Uri
import androidx.activity.compose.PredictiveBackHandler
import androidx.compose.animation.AnimatedContent
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.core.Animatable
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.FastOutSlowInEasing
import androidx.compose.animation.core.LinearEasing
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.slideInHorizontally
import androidx.compose.animation.slideOutHorizontally
import androidx.compose.animation.togetherWith
import androidx.compose.foundation.Canvas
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

/** One line of a list you can open: an icon on its block, a name, and what it is. */
@Composable fun Hit(icon: String, c: Color, name: String, sub: String, open: () -> Unit) {
    val look = LocalLook.current
    Row(Modifier.fillMaxWidth().padding(bottom = 7.dp).press(sink = 2.dp, onClick = open).clip(rememberNotch(4.dp)).background(look.well2).padding(10.dp, 9.dp), Arrangement.spacedBy(12.dp), Alignment.CenterVertically) {
        Box(Modifier.size(38.dp).clip(rememberNotch(4.dp)).background(c).lit(Color(0x55FFFFFF), Color(0x33000000), 3.dp, 4.dp).padding(6.dp)) { PixelIcon(icon, Modifier.fillMaxSize()) }
        Column(Modifier.weight(1f)) { Plain(name, 15.5.sp, weight = 700, maxLines = 2); if (sub.isNotEmpty()) Plain(sub, 13.sp, look.soft, maxLines = 2) }
    }
}

/* ================= find ================= */
@Composable fun Find(act: MainActivity, link: NestedScrollConnection, box: ColumnScope) = with(box) {
    val look = LocalLook.current; var found by remember { mutableStateOf<List<JSONObject>?>(null) }; val focus = remember { FocusRequester() }; val keys = androidx.compose.ui.platform.LocalFocusManager.current; val list = rememberLazyListState()
    fun open(x: JSONObject) { keys.clearFocus(); if (x.has("place")) act.js("show('${x.getString("place")}')") else act.js("open(${JSONObject.quote(x.getString("go"))})") }
    LaunchedEffect(act.asked) { if (act.asked.isNotEmpty()) delay(120); act.js("seek(${JSONObject.quote(act.asked)})") { s -> found = runCatching { val a = org.json.JSONArray(s); (0 until a.length()).map { a.getJSONObject(it) } }.getOrNull() }; list.scrollToItem(0) }
    LaunchedEffect(Unit) { if (act.asked.isEmpty()) { delay(420); runCatching { focus.requestFocus() } } }
    Box(Modifier.padding(14.dp, 14.dp, 14.dp, 0.dp)) { Field(act.asked, "A friend, MA101, SRC-107, library", Modifier.focusRequester(focus).onFocusChanged { if (it.isFocused) act.high++ }, one = true, plain = true, onDone = { if (act.asked.isNotBlank()) found?.firstOrNull()?.let(::open) else keys.clearFocus() }) { act.asked = it } }
    SheetList(act, link, list) {
        val l = found ?: return@SheetList
        if (l.isEmpty()) item { Plain("Nothing here by that name.", color = look.soft) }
        itemsIndexed(l) { _, x -> Hit(x.getString("icon"), hex(x.getString("c")), x.getString("name"), x.optString("sub")) { open(x) } }
    }
}

/* ================= one person ================= */
@Composable fun Person(act: MainActivity, link: NestedScrollConnection, box: ColumnScope) = with(box) {
    val d = act.panes["person"]?.d; val look = LocalLook.current; val list = rememberLazyListState(); val e = d?.optString("e").orEmpty(); LaunchedEffect(e) { list.scrollToItem(0) }
    fun open(x: JSONObject) = act.js("open('person/${x.getString("e")}')")
    SheetList(act, link, list) {
        if (d == null) return@SheetList
        d.optJSONObject("card")?.let { card(act, it, d.words("fig"), e); return@SheetList }
        item { if (d.getString("name").isNotEmpty()) Pixel(d.getString("name"), 32.sp); if (d.getString("say").isNotEmpty()) Plain(d.getString("say"), color = look.soft, modifier = Modifier.padding(top = 3.dp)); Spacer(Modifier.height(14.dp)) }
        if (d.getString("see").isNotEmpty()) item { BlockButton("See ${d.getString("see")} timetable") { act.js("tap({see:'$e'})") }; Spacer(Modifier.height(14.dp)) }
        itemsIndexed(d.list("facts")) { _, f -> val tel = f.optString("tel"); Column(Modifier.fillMaxWidth().padding(bottom = 7.dp).then(if (tel.isEmpty()) Modifier else Modifier.press(label = "Call them") { runCatching { act.startActivity(android.content.Intent(android.content.Intent.ACTION_DIAL, android.net.Uri.parse("tel:$tel"))) } }).clip(rememberNotch(5.dp)).background(look.well2).padding(14.dp, 9.dp, 14.dp, 11.dp)) {
            Plain(f.getString("k"), 13.sp, look.soft); if (f.getString("v").isNotEmpty()) Plain(f.getString("v"), 15.5.sp, weight = 700); if (f.list("l").isNotEmpty()) People(f.list("l"), ::open) } }
        val sq = d.list("squads"); if (sq.isNotEmpty()) item { Heading("Your squads"); FlowRow(horizontalArrangement = Arrangement.spacedBy(7.dp), verticalArrangement = Arrangement.spacedBy(7.dp)) { sq.forEach { x -> val on = x.getBoolean("on")
            Box(Modifier.semantics { selected = on }.press(label = if (on) "Take them out" else "Add them") { act.js("tap({join:${JSONObject.quote(x.getString("id"))},e:'$e'})") }.clip(rememberNotch(4.dp)).background(if (on) Color(0xFFF0559B) else look.well).lit(Color.Transparent, Color(0x33000000), 0.dp, 4.dp).padding(13.dp, 8.dp, 13.dp, 12.dp)) { Pixel((if (on) "" else "+ ") + x.getString("name"), 20.sp, if (on) Deep else look.ink, maxLines = 1) } } } }
        val l = d.list("people"); if (l.isNotEmpty()) item { Heading("Students"); People(l, ::open) }
    }
}
/* A student: a block person on the grass in front of where they are now. The page works out every word (personCard in build/home.js). */
private fun androidx.compose.foundation.lazy.LazyListScope.card(act: MainActivity, c: JSONObject, fig: List<String>, e: String) {
    val self = c.getBoolean("self"); val tel = c.getString("tel"); val first = c.getString("first"); val days = c.list("days"); val same = c.words("same")
    item(key = "scene$e") { val look = LocalLook.current
        Row(horizontalArrangement = Arrangement.spacedBy(14.dp), verticalAlignment = Alignment.CenterVertically) { Face(act, c.optString("face"), 84); Pixel(c.getString("name"), 33.sp, modifier = Modifier.weight(1f)) }; Spacer(Modifier.height(11.dp))
        FlowRow(horizontalArrangement = Arrangement.spacedBy(6.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) { Tag(c.getString("branch"), hex(c.getString("shirt")), Color.White); if (c.getString("group").isNotEmpty()) Tag(c.getString("group"), hex(c.getString("cap")), hex(if (c.getString("capInk") == "#fff") "#ffffff" else c.getString("capInk"))); c.words("tags").forEach { Tag(it, look.well, look.ink) } }
        if (c.getString("did").isNotEmpty()) Plain(c.getString("did"), modifier = Modifier.padding(top = 9.dp)); Spacer(Modifier.height(14.dp)) }
    item(key = "acts$e") { val look = LocalLook.current
        Row(Modifier.fillMaxWidth(), Arrangement.spacedBy(8.dp)) {
            if (tel.isNotEmpty()) { BlockButton("Call", Modifier.weight(1f), Grass, Deep) { runCatching { act.startActivity(android.content.Intent(android.content.Intent.ACTION_DIAL, android.net.Uri.parse("tel:$tel"))) } }; BlockButton("WhatsApp", Modifier.weight(1.25f), Grass, Deep) { act.visit("https://wa.me/" + tel.drop(1)) } }
            BlockButton("Timetable", Modifier.weight(1.25f)) { act.js("tap({see:'$e'})") } }
        if (self) Row(Modifier.fillMaxWidth().padding(top = 8.dp), Arrangement.spacedBy(8.dp)) { BlockButton("Change your skin", Modifier.weight(1f)) { act.js("tap({act:'skin'})") }; BlockButton("Change your photo", Modifier.weight(1.1f)) { act.js("tap({act:'face'})") } }
        if (tel.isNotEmpty()) Row(Modifier.padding(top = 9.dp), Arrangement.spacedBy(8.dp), Alignment.CenterVertically) { Plain(c.getString("telOut"), 15.sp, weight = 700); Plain(if (self) "Not verified" else "Typed by them, not verified", 13.sp, look.soft) }
        else if (c.optString("telSay").isNotEmpty()) Plain(c.getString("telSay").let { if (it == "Not added yet") "$first hasn't added a phone number yet" else it }, 13.5.sp, look.soft, modifier = Modifier.padding(top = 9.dp)) }
    if (same.isNotEmpty() || days.isNotEmpty()) item(key = "both$e") { Heading(if (self) "Your day" else "You and $first")
        if (same.isNotEmpty()) FlowRow(Modifier.padding(bottom = 10.dp), Arrangement.spacedBy(6.dp), Arrangement.spacedBy(6.dp)) { same.forEach { Tag("\u2713 $it", Grass, Deep) } }
        if (days.isNotEmpty()) { TwoDays(days, c.getInt("now")); if (c.getString("free").isNotEmpty()) Plain(c.getString("free"), modifier = Modifier.padding(top = 6.dp)) } }
    val peeps = c.list("peeps"); if (peeps.isNotEmpty()) item(key = "peeps$e") { Heading(if (self) "Your people" else "Who looks after them")
        FlowRow(horizontalArrangement = Arrangement.spacedBy(9.dp), verticalArrangement = Arrangement.spacedBy(9.dp)) { peeps.forEach { p -> Column(Modifier.press(label = p.getString("name") + ", " + p.getString("role")) { act.js("open('person/${p.getString("e")}')") }.clip(rememberNotch(4.dp)).background(LocalLook.current.well2).widthIn(min = 102.dp).padding(11.dp, 11.dp, 11.dp, 12.dp), horizontalAlignment = Alignment.CenterHorizontally) {
            Face(act, p.optString("face"), 62); Spacer(Modifier.height(6.dp)); Plain(p.getString("name"), 14.5.sp, weight = 700, maxLines = 1); Plain(p.getString("role"), 12.5.sp, LocalLook.current.soft, maxLines = 1) } } } }
    val sq = c.list("squads"); if (sq.isNotEmpty()) item(key = "squads$e") { Heading("Your squads"); val look = LocalLook.current
        FlowRow(horizontalArrangement = Arrangement.spacedBy(7.dp), verticalArrangement = Arrangement.spacedBy(7.dp)) { sq.forEach { x -> val on = x.getBoolean("on")
            Box(Modifier.semantics { selected = on }.press(label = if (on) "Take them out" else "Add them") { act.js("tap({join:${JSONObject.quote(x.getString("id"))},e:'$e'})") }.clip(rememberNotch(4.dp)).background(if (on) Color(0xFFF0559B) else look.well).lit(Color.Transparent, Color(0x33000000), 0.dp, 4.dp).padding(13.dp, 8.dp, 13.dp, 12.dp)) { Pixel((if (on) "" else "+ ") + x.getString("name"), 20.sp, if (on) Deep else look.ink, maxLines = 1) } } } }
    if (self) item(key = "why$e") { Plain("Your shirt is the colour of your branch, and your cap is your group's.", 13.sp, LocalLook.current.soft, modifier = Modifier.padding(top = 14.dp)) }
}
/** The block person, 12 by 18. */
@Composable fun Figure(rows: List<String>, shirt: String, cap: String, modifier: Modifier) { val s = hex(shirt); val h = hex(cap)
    val col = remember(shirt, cap) { mapOf('c' to h, 'C' to deepen(h, .7f), 's' to Color(0xFFF2BD7C), 'S' to Color(0xFFC98A4C), 'e' to Deep, 't' to s, 'T' to deepen(s, .78f), 'b' to Color(0xFFF4F1FF), 'p' to Color(0xFF34406E), 'k' to Deep) }
    Canvas(modifier) { val u = size.height / 18f; rows.forEachIndexed { y, r -> r.forEachIndexed { x, q -> col[q]?.let { val l = (x * u).roundToInt().toFloat(); val t = (y * u).roundToInt().toFloat(); drawRect(it, Offset(l, t), Size(((x + 1) * u).roundToInt() - l, ((y + 1) * u).roundToInt() - t)) } } } } }
/** Two days, one above the other, from 8 AM to 9 PM. */
@Composable private fun TwoDays(days: List<JSONObject>, now: Int) { val look = LocalLook.current; fun x(m: Int) = ((m - 480) / 780f).coerceIn(0f, 1f)
    Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
        days.forEach { d -> if (d.getString("name").isNotEmpty()) Plain(d.getString("name"), 13.sp, look.soft, 700)
            Canvas(Modifier.fillMaxWidth().height(30.dp).clip(rememberNotch(3.dp)).background(look.well)) { val p = 4.dp.toPx(); d.list("b").forEach { b -> val l = x(b.getInt("s")) * size.width; val w = x(b.getInt("e")) * size.width - l; val c = hex(b.getString("c")); drawRect(c, Offset(l, p), Size(w, size.height - 2 * p)); drawRect(deepen(c, .75f), Offset(l, size.height - 2 * p), Size(w, p)) }
                if (now in 480..1260) drawRect(look.rose, Offset(x(now) * size.width, 0f), Size(3.dp.toPx(), size.height)) } }
        Row(Modifier.fillMaxWidth()) { listOf(8 to 3f, 11 to 3f, 14 to 3f, 17 to 4f).forEach { (h, w) -> Plain(time(h * 60).replace(":00", ""), 12.sp, look.soft, modifier = Modifier.weight(w)) } } } }
@Composable private fun People(l: List<JSONObject>, open: (JSONObject) -> Unit) = FlowRow(Modifier.padding(top = 4.dp), Arrangement.spacedBy(7.dp), Arrangement.spacedBy(7.dp)) { l.forEach { x -> Box(Modifier.press { open(x) }.clip(rememberNotch(4.dp)).background(LocalLook.current.well).lit(Color.Transparent, Color(0x22000000), 0.dp, 4.dp).padding(11.dp, 6.dp, 11.dp, 10.dp)) { Plain(x.getString("name"), 14.5.sp, weight = 700, maxLines = 1) } } }

/* ================= team ================= */
/** Everyone stands on the campus above this sheet (dressStage in build/home.js). Tap someone, there or here, to read what they did. */
@Composable fun Team(act: MainActivity, link: NestedScrollConnection, box: ColumnScope) = with(box) {
    val d = act.panes["team"]?.d; val look = LocalLook.current; val pick = d?.optInt("mate", -1) ?: -1; val list = rememberLazyListState(); val at = d?.optString("at").orEmpty(); LaunchedEffect(at) { list.scrollToItem(0) }
    SheetList(act, link, list) {
        if (d == null) return@SheetList
        if (at == "draft") { d.optJSONObject("draft")?.let { clashes(it) }; return@SheetList }
        val all = d.list("people"); val fig = d.words("fig"); val p = all.getOrNull(pick)
        if (p != null) item(key = "one") { Pixel(p.getString("name"), 33.sp, modifier = Modifier.padding(top = 12.dp)); val tag = p.words("tag")
            if (tag.size == 2) Row(Modifier.padding(top = 7.dp), Arrangement.spacedBy(6.dp)) { Tag(tag[0], hex(p.getString("shirt")), Color.White); Tag(tag[1], hex(p.getString("cap")), if (p.getString("capInk") == "#fff") Color.White else Deep) }
            Column(Modifier.padding(top = 9.dp), Arrangement.spacedBy(6.dp)) { p.words("did").forEach { Plain(it) } }
            FlowRow(Modifier.padding(top = 11.dp), Arrangement.spacedBy(8.dp), Arrangement.spacedBy(8.dp)) { p.list("links").forEach { x -> BlockButton(x.getString("name"), size = 17.sp) { act.visit(x.getString("url")) } }
                if (p.getString("e").isNotEmpty()) BlockButton("Their profile", size = 17.sp) { act.js("open('person/${p.getString("e")}')") } } }
        item(key = "names") { Heading("Everyone"); FlowRow(horizontalArrangement = Arrangement.spacedBy(7.dp), verticalArrangement = Arrangement.spacedBy(7.dp)) { all.forEachIndexed { i, x -> val on = i == pick
            Box(Modifier.semantics { selected = on }.press { act.js("tap({mate:$i})") }.clip(rememberNotch(4.dp)).background(if (on) Gold else look.well).padding(11.dp, 7.dp, 11.dp, 9.dp)) { Plain(x.getString("name"), 14.sp, if (on) Deep else look.ink, 700, maxLines = 1) } } } }
        item(key = "data") { Heading("Timetable data"); Plain("These students shared or checked their branch's schedule.", color = look.soft, modifier = Modifier.padding(bottom = 10.dp))
            FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) { d.list("data").forEach { x -> val e = x.getString("e")
                Column(Modifier.then(if (e.isEmpty()) Modifier else Modifier.press(label = x.getString("name")) { act.js("open('person/$e')") }).clip(rememberNotch(4.dp)).background(look.well2).widthIn(min = 94.dp).padding(11.dp, 10.dp, 11.dp, 11.dp), horizontalAlignment = Alignment.CenterHorizontally) {
                    if (e.isEmpty()) Figure(fig, x.getString("shirt"), x.getString("cap"), Modifier.size(32.dp, 48.dp)) else Face(act, x.optString("face"), 50); Spacer(Modifier.height(5.dp)); Plain(x.getString("name"), 14.sp, weight = 700, maxLines = 1); Plain(x.getString("branch"), 12.5.sp, look.soft, maxLines = 1) } } } }
        item(key = "yours") { Heading("Your name here"); Plain("An idea, a sketch, a corrected room or a line of code all count. Send it in the 30@RPR Team group.", color = look.soft); Spacer(Modifier.height(11.dp)); BlockButton("How to contribute", size = 18.sp) { act.visit("https://github.com/yatharth1011/thirtyatrpr/blob/main/CONTRIBUTING.md") } }
        val dr = d.optJSONObject("draft"); if (d.optBoolean("can") || dr != null) item(key = "for") { Heading("For the team")
            if (dr != null) { Plain(dr.getString("team"), color = look.soft); Row(Modifier.padding(top = 11.dp), Arrangement.spacedBy(8.dp)) { BlockButton("What to check", size = 18.sp, fill = Grass, ink = Deep) { act.js("open('team/draft')") }; BlockButton("Stop showing it", size = 18.sp) { act.js("tap({act:'teamoff'})") } } }
            else { Plain(d.getString("say").ifEmpty { "Some things here are only for the team." }, color = look.soft); Spacer(Modifier.height(11.dp)); BlockButton("Show them", size = 18.sp, fill = Grass, ink = Deep) { act.js("tap({act:'teamin'})") } } }
    }
}
/** What clashes in the team's copy. Every word comes with it. */
private fun androidx.compose.foundation.lazy.LazyListScope.clashes(d: JSONObject) {
    fun lines(title: String, l: List<Pair<String, String>>) { if (l.isEmpty()) return; item { Heading(title) }; items(l.size) { i -> Column(Modifier.fillMaxWidth().padding(bottom = 6.dp).clip(rememberNotch(4.dp)).background(LocalLook.current.well2).padding(13.dp, 8.dp, 13.dp, 10.dp)) { Plain(l[i].first, weight = 700); if (l[i].second.isNotEmpty()) Plain(l[i].second, 13.sp, LocalLook.current.soft) } } }
    item { Plain(d.getString("lead") + " Found by checking every student and every room in it.", color = LocalLook.current.soft) }
    if (d.words("mine").isEmpty()) item { Heading("Yours"); Plain("Nothing of yours clashes.") } else lines("Yours", d.words("mine").map { it to "" })
    if (d.list("all").isEmpty()) item { Heading("Two classes at once, 2026 batch"); Plain("None. Nobody has two classes at the same time.") }
    lines("Two classes at once, 2026 batch", d.list("all").map { it.getString("text") to it.getString("who") }); item { Heading("Left out of the CY101 labs"); Plain(d.getString("noLab")) }
    lines("One room, two classes: ours", d.words("ours").map { it to "" }); lines("Also unclear", d.words("notes").map { it to "" }); lines("One room, two classes: other batches", d.words("rest").map { it to "" })
}

/* ================= resources ================= */
@Composable fun Resources(act: MainActivity, link: NestedScrollConnection, box: ColumnScope) = with(box) {
    val d = act.panes["resources"]?.d; val look = LocalLook.current; var q by remember { mutableStateOf("") }; val list = rememberLazyListState(); val at = d?.optString("at").orEmpty(); LaunchedEffect(at) { list.scrollToItem(0) }
    SheetList(act, link, list) {
        if (d == null) return@SheetList
        if (d.getString("text").isNotEmpty()) { item { Plain(d.getString("text"), color = look.soft) }; return@SheetList }
        val all = d.list("all"); val shelf = d.list("shelf")
        if (at == "share" || at == "people") { item { Pixel("Add links on the website", 27.sp); Plain("Branch reps can add links, and so can anyone the creator has allowed. It isn't in the app yet, so it opens in your browser.", color = look.soft, modifier = Modifier.padding(top = 4.dp, bottom = 14.dp)); BlockButton("Open the website") { act.visit("$HOME#resources/share") } }; return@SheetList }
        if (at.isNotEmpty()) {
            val b = shelf.firstOrNull { it.getString("id") == at }; val l = all.filter { it.getString("course") == if (at == "general") "" else at }
            item { Column(Modifier.fillMaxWidth().padding(bottom = 12.dp).clip(rememberNotch(5.dp)).background(vivid(hex(b?.getString("c") ?: "#46558f"))).lit(Color(0x44FFFFFF), Color(0x44000000), 4.dp, 5.dp).padding(15.dp, 12.dp, 15.dp, 17.dp)) { Pixel(b?.getString("name") ?: at, 31.sp, Color.White); Plain(b?.getString("title").orEmpty(), 15.sp, Color.White) } }
            if (l.isEmpty()) item { Plain("Nothing has been shared here yet.", color = look.soft) }
            itemsIndexed(l) { _, x -> Shared(act, x, false) }
            item { Spacer(Modifier.height(8.dp)); BlockButton("Add a link here", size = 18.sp, fill = look.trayFrame) { act.js("open('resources/share')") } }
            return@SheetList
        }
        item(key = "q") { Field(q, "Search notes and papers", Modifier.onFocusChanged { if (it.isFocused) act.high++ }, one = true, plain = true) { q = it }; Spacer(Modifier.height(12.dp)) }
        val w = q.lowercase().trim().split(" ").filter { it.isNotEmpty() }
        if (w.isNotEmpty()) { val l = all.filter { x -> val hay = listOf("title", "course", "cname", "note", "by").joinToString(" ") { x.getString(it) }.lowercase(); w.all { it in hay } }; if (l.isEmpty()) item { Plain("No link matches that.", color = look.soft) }; itemsIndexed(l) { _, x -> Shared(act, x, true) }; return@SheetList }
        if (all.isNotEmpty()) { item { Pixel("Latest", 27.sp, modifier = Modifier.padding(bottom = 10.dp)) }; itemsIndexed(all.take(3)) { _, x -> Shared(act, x, true) }; item { Heading("By course") } }
        itemsIndexed(shelf.chunked(2)) { _, r -> Row(Modifier.fillMaxWidth().padding(bottom = 9.dp).height(IntrinsicSize.Min), Arrangement.spacedBy(9.dp)) { r.forEach { b -> val n = b.getInt("n")
            Column(Modifier.weight(1f).fillMaxHeight().press { act.js("open(${JSONObject.quote("resources/" + b.getString("id"))})") }.clip(rememberNotch(5.dp)).background(vivid(hex(b.getString("c")))).lit(Color(0x44FFFFFF), Color(0x44000000), 4.dp, 5.dp).drawBehind { drawRect(Color(0x33000000), size = Size(9.dp.toPx(), size.height)) }.padding(19.dp, 10.dp, 10.dp, 14.dp)) {
                Pixel(b.getString("name"), 24.sp, Color.White, maxLines = 1); Plain(b.getString("title"), 13.sp, Color.White, maxLines = 2, modifier = Modifier.weight(1f)); Plain(if (n == 0) "Nothing yet" else if (n == 1) "1 link" else "$n links", 12.5.sp, Color.White, 700, Modifier.padding(top = 6.dp)) } }
            if (r.size == 1) Spacer(Modifier.weight(1f)) } }
        item { Spacer(Modifier.height(6.dp)); BlockButton("Share a link", size = 18.sp, fill = look.trayFrame) { act.js("open('resources/share')") } }
    }
}
@Composable private fun Shared(act: MainActivity, x: JSONObject, course: Boolean) {
    val look = LocalLook.current
    Row(Modifier.fillMaxWidth().padding(bottom = 8.dp).press(sink = 2.dp, label = "Open " + x.getString("title")) { act.visit(x.getString("url")) }.clip(rememberNotch(5.dp)).background(look.well2).padding(12.dp, 10.dp, 12.dp, 12.dp), Arrangement.spacedBy(12.dp)) {
        Tag(x.getString("kind"), hex(x.getString("c")), modifier = Modifier.padding(top = 2.dp))
        Column(Modifier.weight(1f)) { Plain(x.getString("title"), 15.5.sp, weight = 700); if (x.getString("note").isNotEmpty()) Plain(x.getString("note"), 13.5.sp)
            Plain(listOf(if (course) x.getString("course") else "", "from " + x.getString("by"), x.getString("when")).filter { it.isNotEmpty() }.joinToString(", ").replaceFirstChar { it.uppercase() }, 13.sp, look.soft) }
    }
}

/** Someone's Google photo, or their block face until they have one. */
@Composable fun Face(act: MainActivity, key: String, size: Int) = Box(Modifier.size(size.dp).clip(rememberNotch(if (size > 50) 6.dp else 3.dp)).background(LocalLook.current.well)) {
    act.pictures[key]?.let { Image(it, null, Modifier.fillMaxSize(), contentScale = ContentScale.Crop) } }
