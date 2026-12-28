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
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsPressedAsState
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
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
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.lerp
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
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardCapitalization
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.Velocity
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import org.json.JSONObject
import java.time.LocalDate
import java.time.YearMonth
import java.time.format.DateTimeFormatter
import java.util.Locale
import kotlin.math.abs
import kotlin.math.roundToInt

fun shift(iso: String, days: Long): String = if (iso.isEmpty()) iso else LocalDate.parse(iso).plusDays(days).toString()
fun Modifier.clickableTile(touch: MutableInteractionSource, onClick: () -> Unit) = clickable(touch, null, role = Role.Button, onClick = onClick)
@Composable fun MutableInteractionSource.collectIsPressed() = collectIsPressedAsState()

/** The timetable: a sheet that grows out of its tile, rests under the campus, and goes full when you scroll. */
@Composable fun Timetable(act: MainActivity, day: Day, o: Opened, calendar: () -> Unit, gone: () -> Unit) {
    val look = LocalLook.current; val d = LocalDensity.current; val go = rememberCoroutineScope(); val hap = LocalHapticFeedback.current; val grow = remember { Animatable(0f) }; val back = remember { Animatable(0f) }; val done by rememberUpdatedState(gone); var leaving by remember { mutableStateOf(false) }
    BoxWithConstraints(Modifier.fillMaxSize()) {
        val w = constraints.maxWidth.toFloat(); val h = constraints.maxHeight.toFloat(); val full = WindowInsets.statusBars.getTop(d) + with(d) { 6.dp.toPx() }; val rest = h * .24f; val y = remember { Animatable(rest) }
        fun close() { if (leaving) return; leaving = true; act.js("home()"); go.launch { launch { back.animateTo(0f) }; grow.animateTo(0f, spring(1f, 520f)); done() } }
        fun settle(v: Float) { val to = when { v > 1800 && y.value > rest * .8f || y.value > rest + h * .16f -> null; v < -700 || (y.value < (rest + full) / 2 && v < 700) -> full; else -> rest }; if (to == null) close() else go.launch { y.animateTo(to, spring(.84f, 420f), v) } }
        LaunchedEffect(Unit) { hap.performHapticFeedback(HapticFeedbackType.TextHandleMove); act.hold("sheet", true); grow.animateTo(1f, spring(.84f, 380f)); act.hold("sheet", false); if (!leaving) act.js("open('timetable')") }
        LaunchedEffect(Unit) { snapshotFlow { y.isRunning || y.value < rest * .5f || leaving }.collect { act.hold("pull", it) } }
        DisposableEffect(Unit) { onDispose { act.hold("sheet", false); act.hold("pull", false); act.hold("list", false) } }
        var reached by remember { mutableStateOf(false) }
        LaunchedEffect(day.screen) { if (day.screen == "timetable") reached = true; if (day.screen == "home" && reached) { delay(250); if (act.day.screen == "home") close() } }
        PredictiveBackHandler(!leaving) { moves -> try { moves.collect { back.snapTo(it.progress) }; close() } catch (e: CancellationException) { go.launch { back.animateTo(0f) }; throw e } }
        val link = remember(full, rest) {
            object : NestedScrollConnection {
                override fun onPreScroll(available: Offset, source: NestedScrollSource): Offset { if (available.y >= 0 || y.value <= full) return Offset.Zero; val to = (y.value + available.y).coerceAtLeast(full); val used = to - y.value; go.launch { y.snapTo(to) }; return Offset(0f, used) }
                override fun onPostScroll(consumed: Offset, available: Offset, source: NestedScrollSource): Offset { if (available.y <= 0 || source != NestedScrollSource.Drag) return Offset.Zero; go.launch { y.snapTo(y.value + available.y) }; return Offset(0f, available.y) }
                override suspend fun onPreFling(available: Velocity): Velocity { if (y.value <= full + 1 || abs(y.value - rest) < 1) return Velocity.Zero; settle(available.y); return available }
            }
        }
        val k = grow.value; val b = back.value
        fun m(a: Float, z: Float) = a + (z - a) * k
        val f = if (o.from.width == 0f) androidx.compose.ui.geometry.Rect(0f, h, w, h + 10) else o.from
        val left = m(f.left, b * 22 * d.density); val top = m(f.top, y.value + b * 60 * d.density); val right = m(f.right, w - b * 22 * d.density); val bottom = m(f.bottom, h - b * 40 * d.density)
        Box(Modifier.graphicsLayer { translationX = left; translationY = top }.size(with(d) { (right - left).coerceAtLeast(1f).toDp() }, with(d) { (bottom - top).coerceAtLeast(1f).toDp() }).clip(rememberNotch(6.dp)).background(lerp(o.tile.color, look.card, (k * 1.6f - .4f).coerceIn(0f, 1f)))) {
            Column(Modifier.fillMaxSize().graphicsLayer { alpha = ((k - .45f) / .55f).coerceIn(0f, 1f) }) {
                val pull = rememberDraggableState { dy -> go.launch { y.snapTo((y.value + dy).coerceAtLeast(full)) } }
                Row(Modifier.fillMaxWidth().background(look.bar).draggable(pull, Orientation.Vertical, onDragStopped = { settle(it) }).padding(14.dp, 12.dp), Arrangement.spacedBy(10.dp), Alignment.CenterVertically) {
                    Box(Modifier.size(38.dp).clip(rememberNotch(4.dp)).background(o.tile.color).padding(6.dp)) { PixelIcon("timetable", Modifier.fillMaxSize()) }
                    Pixel("Timetable", 30.sp, modifier = Modifier.weight(1f), maxLines = 1); BlockButton("Close", fill = look.trayFrame) { close() }
                }
                Body(act, day, Modifier.weight(1f).nestedScroll(link), calendar)
            }
        }
    }
}

@Composable private fun Body(act: MainActivity, day: Day, modifier: Modifier, calendar: () -> Unit) {
    val hap = LocalHapticFeedback.current; val go = rememberCoroutineScope(); val x = remember { Animatable(0f) }; val now by rememberUpdatedState(day)
    Column(modifier) {
        Column(Modifier.padding(14.dp, 14.dp, 14.dp, 0.dp)) { DayBar(act, day, calendar); Spacer(Modifier.height(12.dp)); Week(act, day); Spacer(Modifier.height(14.dp)) }
        AnimatedContent(day, Modifier.weight(1f).fillMaxWidth().graphicsLayer { translationX = x.value }.pointerInput(Unit) {   // a swipe across the day turns it
            var far = 0f
            detectHorizontalDragGestures({ far = 0f }, onDragEnd = { if (abs(far) > 70.dp.toPx()) { hap.performHapticFeedback(HapticFeedbackType.LongPress); act.js("day('${shift(now.iso, if (far < 0) 1 else -1)}')") }; go.launch { x.animateTo(0f, spring(.7f, 500f)) } }, onDragCancel = { go.launch { x.animateTo(0f) } }) { c, dx -> far += dx; c.consume(); go.launch { x.snapTo(far * .35f) } }
        }, transitionSpec = { val s = if (targetState.iso >= initialState.iso) 1 else -1; (slideInHorizontally(spring(.9f, 420f)) { s * it } + fadeIn()) togetherWith (slideOutHorizontally(spring(1f, 520f)) { -s * it / 2 } + fadeOut(tween(140))) }, contentKey = { it.iso }, label = "day") { DayList(act, it) }
    }
}

@Composable private fun DayBar(act: MainActivity, day: Day, calendar: () -> Unit) = Row(Modifier.fillMaxWidth(), Arrangement.spacedBy(8.dp), Alignment.CenterVertically) {
    val look = LocalLook.current
    CompositionLocalProvider(LocalLook provides look.copy(headBtn = look.well, headInk = look.ink)) {
        Step("\u2039", "Previous week") { act.js("day('${shift(day.iso, -7)}')") }
        Box(Modifier.weight(1f).press(sink = 1.dp, label = "Pick a date", onClick = calendar).padding(4.dp, 8.dp), Alignment.Center) { Pixel(day.long + "  \u25be", 21.sp, maxLines = 1) }
        Step("\u203a", "Next week") { act.js("day('${shift(day.iso, 7)}')") }
        AnimatedVisibility(day.iso != day.today) { Box(Modifier.press(label = "Today") { act.js("day('${day.today}')") }.clip(rememberNotch(4.dp)).background(look.well).padding(11.dp, 9.dp)) { Plain("Today", 13.5.sp, weight = 700) } }
    }
}

@Composable private fun Week(act: MainActivity, day: Day) = Row(Modifier.fillMaxWidth(), Arrangement.spacedBy(4.dp)) {
    val look = LocalLook.current
    day.week.forEachIndexed { i, x ->
        val on by animateFloatAsState(if (x.iso == day.iso) 1f else 0f, tween(180), label = "picked"); val ink = lerp(look.ink, Deep, on)
        Column(Modifier.weight(1f).press(label = x.iso) { act.js("day('${x.iso}')") }.clip(rememberNotch(4.dp)).background(lerp(look.well, Gold, on)).lit(Color(0x33FFFFFF), Color(0x22000000), 3.dp, 4.dp).padding(3.dp, 5.dp, 3.dp, 8.dp).heightIn(min = 52.dp), horizontalAlignment = Alignment.CenterHorizontally) {
            Plain("MTWTFSS"[i].toString(), 11.5.sp, lerp(look.soft, Deep, on), 600); Pixel(x.n.toString(), 23.sp, if (x.today && on < .5f) look.rose else ink)
            Spacer(Modifier.height(3.dp)); x.colors.chunked(4).forEach { r -> Row(Modifier.padding(bottom = 2.dp), Arrangement.spacedBy(2.dp)) { r.forEach { Box(Modifier.size(7.dp, 6.dp).background(it)) } } }
        }
    }
}

@Composable private fun DayList(act: MainActivity, day: Day) {
    val look = LocalLook.current; val list = rememberLazyListState()
    LaunchedEffect(list) { snapshotFlow { list.isScrollInProgress }.collect { act.hold("list", it) } }
    LazyColumn(Modifier.fillMaxSize().imePadding(), list, contentPadding = PaddingValues(14.dp, 0.dp, 14.dp, 14.dp + WindowInsets.navigationBars.asPaddingValues().calculateBottomPadding())) {
        if (day.saved.isNotEmpty()) item { Plain(day.saved, 13.sp, modifier = Modifier.padding(bottom = 10.dp)) }
        if (day.wait.isNotEmpty()) item { Plain(day.wait) }
        else if (day.items.isEmpty()) {
            item { Drop(0) { Column(Modifier.fillMaxWidth().clip(rememberNotch(5.dp)).background(look.well2)) { act.pictures[day.rest]?.let { p -> Fade { a -> Image(p, null, Modifier.fillMaxWidth().height(170.dp).graphicsLayer { alpha = a }, contentScale = ContentScale.Crop) } }; Column(Modifier.padding(16.dp)) { Pixel("No classes", 27.sp); listOf(day.note, day.empty).filter { it.isNotEmpty() }.forEach { Plain(it, color = look.soft, modifier = Modifier.padding(top = 4.dp)) }; if (day.next.isNotEmpty()) { Spacer(Modifier.height(12.dp)); BlockButton("See that day") { act.js("day('${day.next}')") } } } } } }
            if (day.dates.isNotEmpty()) { item { Pixel("Semester 2 dates", 27.sp, modifier = Modifier.padding(top = 22.dp, bottom = 10.dp)) }; val soon = day.dates.indexOfFirst { it.inDays >= 0 }; itemsIndexed(day.dates) { i, x -> Drop(i + 1) { LeafRow(x, i == soon) } } }
        } else {
            item { val n = day.items.size; Pixel("$n ${if (n == 1) "class" else "classes"}, ${time(day.items.minOf { it.start })} to ${time(day.items.maxOf { it.end })}", 20.sp, look.soft, Modifier.padding(bottom = 10.dp)) }
            itemsIndexed(day.items, key = { _, x -> x.key }) { i, x ->
                val end = day.items.take(i).maxOfOrNull { it.end } ?: x.start
                Drop(i) { Column { if (x.start - end >= 20) Gap(x.start - end, if (x.state.isEmpty() && day.items.any { it.state.isNotEmpty() } && day.t in end until x.start) x.start - day.t else null); Brick(act, day, x) } }
            }
        }
    }
}

/** Blocks land one after another when a day opens. */
@Composable private fun Drop(i: Int, content: @Composable () -> Unit) {
    val k = remember { Animatable(0f) }; LaunchedEffect(Unit) { delay(minOf(i, 9) * 34L); k.animateTo(1f, spring(.68f, 360f)) }
    Box(Modifier.graphicsLayer { alpha = (k.value * 1.6f).coerceIn(0f, 1f); translationY = (k.value - 1) * 30.dp.toPx() }) { content() }
}

@Composable private fun Gap(free: Int, left: Int?) = Row(Modifier.fillMaxWidth().padding(start = 58.dp, bottom = 9.dp).height(30.dp), Arrangement.spacedBy(10.dp), Alignment.CenterVertically) {
    val look = LocalLook.current; fun Modifier.dots() = height(4.dp).drawBehind { var x = 0f; while (x < size.width) { drawRect(look.rail, Offset(x, 0f), Size(minOf(8.dp.toPx(), size.width - x), size.height)); x += 14.dp.toPx() } }
    Box(Modifier.width(22.dp).dots())
    if (left != null) Box(Modifier.clip(rememberNotch(3.dp)).background(Gold).padding(9.dp, 4.dp, 9.dp, 6.dp)) { Pixel("Free now, ${long(left)} left", 18.sp, Deep) } else Plain("${long(free)} free", 13.sp, look.soft)
    Box(Modifier.weight(1f).dots())
}

@Composable private fun Brick(act: MainActivity, day: Day, x: Lesson) {
    val look = LocalLook.current; var open by rememberSaveableKey(x.key); val past = x.state == "past"; val on = x.state == "on"
    val face = if (past) deepen(lerp(Color(0xFF7D7A96), x.color, .45f), .72f) else deepen(x.color, if (look.dark) .56f else .76f); val pic = if (past) null else act.pictures[x.picture]; val (h, ap) = clock(x.start)
    Column(Modifier.padding(bottom = 9.dp)) {
        Row(Modifier.height(IntrinsicSize.Min)) {
            Column(Modifier.width(52.dp).padding(top = 8.dp)) { Pixel(h, 23.sp, if (on) look.rose else if (past) look.soft else look.ink); Plain(ap, 12.sp, look.soft) }
            Spacer(Modifier.width(6.dp))
            Box(Modifier.weight(1f).fillMaxHeight().press(label = "Open ${x.title}") { open = !open }.clip(rememberNotch(5.dp)).background(face).heightIn(min = if (past) 0.dp else ((x.end - x.start) * 1.3f).coerceIn(78f, 168f).dp)) {
                if (pic != null) Fade { a -> Box(Modifier.matchParentSize(), Alignment.CenterEnd) { Image(pic, null, Modifier.fillMaxHeight().fillMaxWidth(.46f).padding(top = 9.dp, end = 5.dp, bottom = if (on) 18.dp else 10.dp).graphicsLayer { compositingStrategy = CompositingStrategy.Offscreen; alpha = a }.drawWithContent { drawContent(); drawRect(Brush.horizontalGradient(listOf(Color.Transparent, Color.Black), 0f, size.width * .58f), blendMode = BlendMode.DstIn) }, alignment = androidx.compose.ui.BiasAlignment(.2f, .1f), contentScale = ContentScale.Crop) } }
                Column(Modifier.fillMaxWidth(if (past) 1f else .74f).padding(13.dp, if (past) 7.dp else 10.dp, 10.dp, if (past) 11.dp else if (on) 26.dp else 15.dp)) {
                    Pixel(x.title, if (past) 20.sp else 22.sp, Color.White)
                    if (!past && x.who.isNotEmpty()) Plain(x.who, 13.sp, Color.White)
                    if (past) Plain(listOf(x.where, "till " + time(x.end)).filter { it.isNotEmpty() }.joinToString("  "), 13.sp, Color.White)
                    else { Spacer(Modifier.height(7.dp)); if (x.where.isNotEmpty()) Box(Modifier.padding(bottom = 4.dp).clip(rememberNotch(3.dp)).background(Color(0xCC14132E)).padding(9.dp, 3.dp, 9.dp, 4.dp)) { Plain(x.where, 13.sp, Color.White, 700) }; Row(horizontalArrangement = Arrangement.spacedBy(9.dp), verticalAlignment = Alignment.CenterVertically) { Plain("till " + time(x.end), 13.sp, Color.White); if (on) Box(Modifier.clip(rememberNotch(3.dp)).background(Gold).padding(8.dp, 2.dp, 8.dp, 4.dp)) { Pixel(long(x.end - day.t) + " left", 17.sp, Deep, maxLines = 1) } } }
                    if (x.moved.isNotEmpty()) Plain("Moved from " + x.moved, 13.sp, Color.White, 700)
                    if (x.note.isNotEmpty() && !open) Box(Modifier.padding(top = 8.dp).background(look.note).padding(10.dp, 6.dp)) { Plain(x.note, 13.sp, look.noteInk) }
                }
                Box(Modifier.matchParentSize().lit(Color(0x55FFFFFF), Color(0x55000000), 4.dp, 5.dp, Color(0x22FFFFFF)))
                if (on) {
                    val part by animateFloatAsState((day.t - x.start) / (x.end - x.start).toFloat(), tween(600), label = "part")
                    Box(Modifier.matchParentSize().drawBehind { val e = 4.dp.toPx(); drawRect(Color(0xFF14132E), Offset(e, size.height - e * 3.2f), Size(size.width - 2 * e, e * 2.2f)); drawRect(Gold, Offset(e, size.height - e * 3.2f), Size((size.width - 2 * e) * part, e * 2.2f)); drawRect(Gold, Offset(e / 2, e / 2), Size(size.width - e, size.height - e), style = androidx.compose.ui.graphics.drawscope.Stroke(e)) })
                }
            }
        }
        AnimatedVisibility(open) { Note(act, x) }
    }
}
@Composable private fun Fade(content: @Composable (Float) -> Unit) { val a = remember { Animatable(0f) }; LaunchedEffect(Unit) { a.animateTo(1f, tween(400)) }; content(a.value) }
@Composable private fun rememberSaveableKey(k: String) = androidx.compose.runtime.saveable.rememberSaveable(k) { mutableStateOf(false) }

@Composable private fun Note(act: MainActivity, x: Lesson) {
    val look = LocalLook.current; var text by remember(x.key) { mutableStateOf(x.note) }
    LaunchedEffect(text) { if (text != x.note) { delay(350); act.js("note(${JSONObject.quote(x.key)},${JSONObject.quote(text)})") } }
    DisposableEffect(x.key) { onDispose { if (text != x.note) act.js("note(${JSONObject.quote(x.key)},${JSONObject.quote(text)})") } }
    Column(Modifier.fillMaxWidth().background(look.well2).padding(16.dp, 14.dp), Arrangement.spacedBy(8.dp)) {
        if (x.desc.isNotEmpty()) Plain(x.where.substringBefore(" (") + ": " + x.desc, 12.sp, look.soft)
        Plain("Note for this class", 13.sp, look.soft); Field(text, "What was taught, or what to bring", Modifier.heightIn(min = 68.dp), false) { text = it.take(600) }
        if (x.link.isNotEmpty()) BlockButton("Open link", size = 18.sp) { runCatching { act.startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(x.link))) } }
        Plain("Only you can see your note. It stays on this device.", 12.sp, look.soft)
    }
}

@Composable private fun Field(value: String, hint: String, modifier: Modifier = Modifier, one: Boolean, onDone: () -> Unit = {}, set: (String) -> Unit) {
    val look = LocalLook.current
    BasicTextField(value, set, modifier.fillMaxWidth().clip(rememberNotch(4.dp)).background(look.well).padding(13.dp, 11.dp), textStyle = TextStyle(look.ink, 16.sp, fontFamily = Fig), singleLine = one, cursorBrush = SolidColor(look.ink),
        keyboardOptions = KeyboardOptions(if (one) KeyboardCapitalization.Characters else KeyboardCapitalization.Sentences, autoCorrect = !one, imeAction = if (one) ImeAction.Done else ImeAction.Default), keyboardActions = KeyboardActions(onDone = { onDone() })) { inner -> Box { if (value.isEmpty()) BasicText(hint, style = TextStyle(look.soft, 16.sp, fontFamily = Fig)); inner() } }
}

@Composable private fun LeafRow(x: Leaf, next: Boolean) {
    val look = LocalLook.current; val date = LocalDate.parse(x.iso); val c = if (x.exam) Color(0xFFD13220) else if (x.text.contains("no classes", true)) Color(0xFF1F8A3B) else Color(0xFF2F86E0); val f = DateTimeFormatter.ofPattern("EEE d MMM", Locale.UK)
    Row(Modifier.fillMaxWidth().padding(bottom = 10.dp).graphicsLayer { alpha = if (x.inDays < 0) .55f else 1f }, Arrangement.spacedBy(14.dp), Alignment.CenterVertically) {
        Column(Modifier.width(52.dp).clip(rememberNotch(4.dp)).background(look.well).lit(Color.Transparent, Color(0x22000000), 0.dp, 4.dp).padding(bottom = 7.dp), horizontalAlignment = Alignment.CenterHorizontally) { Box(Modifier.fillMaxWidth().background(deepen(c, .86f)).padding(2.dp), Alignment.Center) { Plain(date.format(DateTimeFormatter.ofPattern("MMM", Locale.UK)), 11.5.sp, Color.White, 700) }; Pixel(date.dayOfMonth.toString(), 26.sp) }
        Column(Modifier.weight(1f)) { Plain(x.text, 15.sp, weight = 700); Plain(if (x.till.isNotEmpty()) "Till " + LocalDate.parse(x.till).format(f) else date.format(DateTimeFormatter.ofPattern("EEEE", Locale.UK)), 13.sp, look.soft) }
        if (next) Box(Modifier.clip(rememberNotch(3.dp)).background(Gold).padding(9.dp, 4.dp, 9.dp, 6.dp)) { Pixel(when (x.inDays) { 0 -> "today"; 1 -> "tomorrow"; else -> "in ${x.inDays} days" }, 18.sp, Deep) }
    }
}

/* ---- small windows over everything ---- */
@Composable private fun Window(close: () -> Unit, content: @Composable ColumnScope.() -> Unit) {
    val k = remember { Animatable(0f) }; LaunchedEffect(Unit) { k.animateTo(1f, spring(.7f, 480f)) }
    androidx.activity.compose.BackHandler(onBack = close)
    Box(Modifier.fillMaxSize().background(Color(0xFF141430).copy(alpha = .6f * k.value.coerceIn(0f, 1f))).clickable(remember { MutableInteractionSource() }, null, onClick = close).systemBarsPadding().imePadding().padding(16.dp), Alignment.Center) {
        Panel(Modifier.widthIn(max = 420.dp).graphicsLayer { scaleX = .86f + .14f * k.value; scaleY = scaleX; alpha = k.value.coerceIn(0f, 1f) }.clickable(remember { MutableInteractionSource() }, null) {}) { Column(Modifier.verticalScroll(rememberScrollState()).padding(20.dp), content = content) }
    }
}

@Composable fun Login(act: MainActivity, close: () -> Unit) = Window(close) {
    var text by remember { mutableStateOf("") }; var bad by remember { mutableStateOf(false) }; val focus = remember { FocusRequester() }; val shake = remember { Animatable(0f) }; val go = rememberCoroutineScope(); val hap = LocalHapticFeedback.current; val look = LocalLook.current
    fun send() = act.js("login(${JSONObject.quote(text)})") { if (it == "true") close() else { bad = true; hap.performHapticFeedback(HapticFeedbackType.LongPress); go.launch { for (v in listOf(14f, -11f, 7f, -4f, 0f)) shake.animateTo(v, tween(55)) } } }
    LaunchedEffect(Unit) { delay(200); runCatching { focus.requestFocus() } }
    Pixel("Your entry number", 30.sp); Plain("There is no password: it only looks up your schedule.", color = look.soft, modifier = Modifier.padding(top = 4.dp, bottom = 14.dp))
    Field(text, "2026AIB1001", Modifier.graphicsLayer { translationX = shake.value.dp.toPx() }.focusRequester(focus), true, { send() }) { text = it.uppercase().take(12); bad = false }
    AnimatedVisibility(bad) { Plain("That entry number isn't in the 2026 batch list. It looks like 2026AIB1001.", 13.sp, look.rose, 600, Modifier.padding(top = 8.dp)) }
    Spacer(Modifier.height(16.dp)); BlockButton("Continue") { send() }
}

@Composable fun Calendar(day: Day, close: () -> Unit, pick: (String) -> Unit) = Window(close) {
    val look = LocalLook.current; var month by remember { mutableStateOf(YearMonth.from(LocalDate.parse(day.iso))) }
    Row(verticalAlignment = Alignment.CenterVertically) {
        CompositionLocalProvider(LocalLook provides look.copy(headBtn = look.well, headInk = look.ink)) { Step("\u2039", "Previous month") { month = month.minusMonths(1) }; Box(Modifier.weight(1f), Alignment.Center) { Pixel(month.format(DateTimeFormatter.ofPattern("MMMM yyyy", Locale.UK)), 24.sp) }; Step("\u203a", "Next month") { month = month.plusMonths(1) } }
    }
    Spacer(Modifier.height(12.dp)); Row { "MTWTFSS".forEach { Plain(it.toString(), 12.sp, look.soft, 600, Modifier.weight(1f), align = TextAlign.Center) } }; Spacer(Modifier.height(5.dp))
    AnimatedContent(month, transitionSpec = { val s = if (targetState > initialState) 1 else -1; (slideInHorizontally { s * it / 3 } + fadeIn()) togetherWith (slideOutHorizontally { -s * it / 3 } + fadeOut(tween(100))) }, label = "month") { m ->
        val lead = m.atDay(1).dayOfWeek.value - 1
        Column(verticalArrangement = Arrangement.spacedBy(5.dp)) { for (r in 0 until 6) Row(Modifier.height(40.dp), Arrangement.spacedBy(5.dp)) { for (c in 0 until 7) { val n = r * 7 + c - lead + 1
            if (n !in 1..m.lengthOfMonth()) Spacer(Modifier.weight(1f)) else { val iso = m.atDay(n).toString(); val on = iso == day.iso; Box(Modifier.weight(1f).fillMaxHeight().press { pick(iso) }.clip(rememberNotch(3.dp)).background(if (on) Gold else look.well).semantics { contentDescription = iso }, Alignment.Center) { Plain(n.toString(), 14.sp, if (on) Deep else if (iso == day.today) look.rose else look.ink, 700) } } } } }
    }
    Spacer(Modifier.height(12.dp)); Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) { BlockButton("Today") { pick(day.today) }; BlockButton("Close", fill = look.trayFrame, onClick = close) }
}
