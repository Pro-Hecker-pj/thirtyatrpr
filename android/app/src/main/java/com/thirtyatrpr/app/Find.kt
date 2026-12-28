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
        item { if (d.getString("name").isNotEmpty()) Pixel(d.getString("name"), 32.sp); if (d.getString("say").isNotEmpty()) Plain(d.getString("say"), color = look.soft, modifier = Modifier.padding(top = 3.dp)); Spacer(Modifier.height(14.dp)) }
        if (d.getString("see").isNotEmpty()) item { BlockButton("See ${d.getString("see")} timetable") { act.js("tap({see:'$e'})") }; Spacer(Modifier.height(14.dp)) }
        itemsIndexed(d.list("facts")) { _, f -> Column(Modifier.fillMaxWidth().padding(bottom = 7.dp).clip(rememberNotch(5.dp)).background(look.well2).padding(14.dp, 9.dp, 14.dp, 11.dp)) {
            Plain(f.getString("k"), 13.sp, look.soft); if (f.getString("v").isNotEmpty()) Plain(f.getString("v"), 15.5.sp, weight = 700); if (f.list("l").isNotEmpty()) People(f.list("l"), ::open) } }
        val sq = d.list("squads"); if (sq.isNotEmpty()) item { Heading("Your squads"); FlowRow(horizontalArrangement = Arrangement.spacedBy(7.dp), verticalArrangement = Arrangement.spacedBy(7.dp)) { sq.forEach { x -> val on = x.getBoolean("on")
            Box(Modifier.semantics { selected = on }.press(label = if (on) "Take them out" else "Add them") { act.js("tap({join:${JSONObject.quote(x.getString("id"))},e:'$e'})") }.clip(rememberNotch(4.dp)).background(if (on) Color(0xFFF0559B) else look.well).lit(Color.Transparent, Color(0x33000000), 0.dp, 4.dp).padding(13.dp, 8.dp, 13.dp, 12.dp)) { Pixel((if (on) "" else "+ ") + x.getString("name"), 20.sp, if (on) Deep else look.ink, maxLines = 1) } } } }
        val l = d.list("people"); if (l.isNotEmpty()) item { Heading("Students"); People(l, ::open) }
    }
}
@Composable private fun People(l: List<JSONObject>, open: (JSONObject) -> Unit) = FlowRow(Modifier.padding(top = 4.dp), Arrangement.spacedBy(7.dp), Arrangement.spacedBy(7.dp)) { l.forEach { x -> Box(Modifier.press { open(x) }.clip(rememberNotch(4.dp)).background(LocalLook.current.well).lit(Color.Transparent, Color(0x22000000), 0.dp, 4.dp).padding(11.dp, 6.dp, 11.dp, 10.dp)) { Plain(x.getString("name"), 14.5.sp, weight = 700, maxLines = 1) } } }

/* ================= team ================= */
private val SHIRTS = listOf(0xFFC43FA8, 0xFF2F86E0, 0xFF35B44A, 0xFFEA3F2E, 0xFF12A5A0, 0xFF8A54D6, 0xFFE0701A).map { Color(it) }
@Composable fun Team(act: MainActivity, link: NestedScrollConnection, box: ColumnScope) = with(box) {
    val d = act.panes["team"]?.d; val look = LocalLook.current
    SheetList(act, link) {
        if (d == null) return@SheetList
        itemsIndexed(d.list("people")) { i, p -> val c = SHIRTS[i % SHIRTS.size]
            Column(Modifier.fillMaxWidth().padding(bottom = 11.dp).clip(rememberNotch(5.dp)).background(look.well2)) {
                Box(Modifier.fillMaxWidth().background(deepen(c, .8f)).lit(Color(0x44FFFFFF), Color(0x33000000), 3.dp, 4.dp).padding(14.dp, 8.dp, 14.dp, 12.dp)) { Pixel(p.getString("name"), 25.sp, Color.White) }
                Column(Modifier.padding(14.dp, 10.dp, 14.dp, 14.dp), Arrangement.spacedBy(6.dp)) { p.words("did").forEach { Plain(it, 14.5.sp) }
                    val l = p.list("links"); if (l.isNotEmpty()) FlowRow(Modifier.padding(top = 5.dp), Arrangement.spacedBy(8.dp), Arrangement.spacedBy(8.dp)) { l.forEach { x -> BlockButton(x.getString("name"), size = 17.sp, fill = look.trayFrame) { act.visit(x.getString("url")) } } } }
            } }
        item { Heading("Timetable data"); Plain("These students shared or checked their branch's schedule.", color = look.soft, modifier = Modifier.padding(bottom = 10.dp))
            FlowRow(horizontalArrangement = Arrangement.spacedBy(7.dp), verticalArrangement = Arrangement.spacedBy(7.dp)) { d.list("data").forEach { x -> Column(Modifier.clip(rememberNotch(4.dp)).background(look.well2).padding(11.dp, 6.dp, 11.dp, 8.dp)) { Plain(x.getString("name"), 14.sp, weight = 700); Plain(x.getString("branch"), 12.5.sp, look.soft) } } } }
        item { Heading("Your name here"); Plain("An idea, a sketch, a corrected room or a line of code all count. Send it in the 30@RPR Team group.", color = look.soft); Spacer(Modifier.height(11.dp)); BlockButton("How to contribute", size = 18.sp) { act.visit("https://github.com/yatharth1011/thirtyatrpr/blob/main/CONTRIBUTING.md") } }
    }
}

/* ================= resources ================= */
@Composable fun Resources(act: MainActivity, link: NestedScrollConnection, box: ColumnScope) = with(box) {
    val d = act.panes["resources"]?.d; val look = LocalLook.current; var q by remember { mutableStateOf("") }; val list = rememberLazyListState(); val at = d?.optString("at").orEmpty(); LaunchedEffect(at) { list.scrollToItem(0) }
    SheetList(act, link, list) {
        if (d == null) return@SheetList
        if (d.getString("text").isNotEmpty()) { item { Plain(d.getString("text"), color = look.soft) }; return@SheetList }
        val all = d.list("all"); val shelf = d.list("shelf")
        if (at == "share" || at == "people") { item { Pixel("Add links on the website", 27.sp); Plain("Branch reps can add links, and so can anyone the creator has allowed. It needs your IIT Ropar Google account, and the app can't sign in to Google yet.", color = look.soft, modifier = Modifier.padding(top = 4.dp, bottom = 14.dp)); BlockButton("Open the website") { act.visit("$HOME#resources/share") } }; return@SheetList }
        if (at.isNotEmpty()) {
            val b = shelf.firstOrNull { it.getString("id") == at }; val l = all.filter { it.getString("course") == if (at == "general") "" else at }
            item { Column(Modifier.fillMaxWidth().padding(bottom = 12.dp).clip(rememberNotch(5.dp)).background(deepen(hex(b?.getString("c") ?: "#46558f"), if (look.dark) .56f else .72f)).lit(Color(0x44FFFFFF), Color(0x44000000), 4.dp, 5.dp).padding(15.dp, 12.dp, 15.dp, 17.dp)) { Pixel(b?.getString("name") ?: at, 31.sp, Color.White); Plain(b?.getString("title").orEmpty(), 15.sp, Color.White) } }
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
            Column(Modifier.weight(1f).fillMaxHeight().press { act.js("open(${JSONObject.quote("resources/" + b.getString("id"))})") }.clip(rememberNotch(5.dp)).background(deepen(hex(b.getString("c")), if (look.dark) .56f else .72f)).lit(Color(0x44FFFFFF), Color(0x44000000), 4.dp, 5.dp).drawBehind { drawRect(Color(0x33000000), size = Size(9.dp.toPx(), size.height)) }.padding(19.dp, 10.dp, 10.dp, 14.dp)) {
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
