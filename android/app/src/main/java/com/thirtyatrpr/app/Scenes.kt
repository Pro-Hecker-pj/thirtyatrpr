package com.thirtyatrpr.app

import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.LinearEasing
import androidx.compose.animation.core.tween
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.ImageBitmap
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.layout.onPlaced
import androidx.compose.ui.layout.positionInParent
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.first
import org.json.JSONObject
import kotlin.math.PI
import kotlin.math.abs
import kotlin.math.roundToInt
import kotlin.math.sin

/** A place on campus in the light it has now, with grass in front to stand on. */
@Composable fun Scene(pic: ImageBitmap?, height: Int, grass: Int, content: @Composable BoxScope.() -> Unit) { val look = LocalLook.current
    Box(Modifier.fillMaxWidth().height(height.dp).clip(rememberNotch(6.dp)).background(if (look.dark) Color(0xFF3A3A7A) else Color(0xFF9FD0F2))) {
        pic?.let { p -> Fade { a -> Image(p, null, Modifier.fillMaxSize().padding(bottom = (grass - 8).dp).graphicsLayer { alpha = a }, contentScale = ContentScale.Crop) } }
        Canvas(Modifier.fillMaxWidth().height(grass.dp).align(Alignment.BottomCenter)) { val u = 6.dp.toPx(); val dirt = size.height - u * 1.6f; drawRect(Color(0xFF8A5A2B)); drawRect(Grass, size = Size(size.width, dirt)); var x = 0f; var i = 0
            while (x < size.width) { val k = listOf(2, 0, 1, 3, 0, 2, 1)[i++ % 7]; drawRect(Color(0xFF58A035), Offset(x, dirt), Size(u * 1.7f, u * .4f * (k % 3))); if (grass > 70) { if (k == 3) drawRect(Color(0xFF7FCF52), Offset(x, u * 8f), Size(u * 1.7f, u * .8f)); if (k == 2) drawRect(Color(0xFF58A035), Offset(x, u * 4.4f), Size(u * 1.7f, u * .8f)) }; x += u * 1.7f } }
        content()
    }
}
/** A picture made of squares, from words of letters. */
@Composable fun Squares(rows: List<String>, col: Map<Char, Color>, modifier: Modifier) = Canvas(modifier) { val u = size.height / rows.size
    rows.forEachIndexed { y, r -> r.forEachIndexed { x, q -> col[q]?.let { val l = (x * u).roundToInt().toFloat(); val t = (y * u).roundToInt().toFloat(); drawRect(it, Offset(l, t), Size(((x + 1) * u).roundToInt() - l, ((y + 1) * u).roundToInt() - t)) } } } }
@Composable private fun Sign(text: String, fill: Color = Color.White, ink: Color = Deep, size: Int = 17) = Box(Modifier.clip(rememberNotch(3.dp)).background(fill).padding(7.dp, 1.dp, 7.dp, 3.dp)) { Pixel(text, size.sp, ink, maxLines = 1) }

/** The road through the exams: a castle for an end-sem, a tower for a mid-sem, a flag for a quiz, and you before the next one. */
@Composable fun Road(act: MainActivity, d: JSONObject) {
    val all = d.list("all"); if (all.isEmpty()) return; val at = d.getInt("at"); val art = d.getJSONObject("art"); val fig = d.words("fig"); val me = d.optJSONObject("me"); val run = rememberScrollState(); val walk = remember { Animatable(1f) }; var wide by remember { mutableIntStateOf(0) }; var mine by remember { mutableFloatStateOf(-1f) }
    LaunchedEffect(Unit) { snapshotFlow { mine >= 0 && wide > 0 }.first { it }; run.scrollTo((mine - wide * .3f).roundToInt().coerceAtLeast(0)) }; LaunchedEffect(Unit) { delay(420); walk.animateTo(0f, tween(820, easing = LinearEasing)) }
    @Composable fun You() = Column(Modifier.onPlaced { if (mine < 0) mine = it.positionInParent().x }.widthIn(min = 92.dp).padding(bottom = 16.dp), horizontalAlignment = Alignment.CenterHorizontally) {
        Sign(d.getString("say"), Gold, size = 20); Spacer(Modifier.height(8.dp)); if (me != null) Figure(fig, me.getString("shirt"), me.getString("cap"), Modifier.size(62.dp, 93.dp).graphicsLayer { val t = walk.value; translationX = -150.dp.toPx() * t; translationY = -abs(sin(t * 2 * PI)).toFloat() * 24.dp.toPx() }) }
    Box(Modifier.onPlaced { wide = it.size.width }) { Scene(act.pictures[d.optString("pic")], 222, 58) {
        Row(Modifier.fillMaxSize().horizontalScroll(run)) { Box(Modifier.fillMaxHeight()) {
            Canvas(Modifier.matchParentSize()) { val s = 15.dp.toPx(); val g = 26.dp.toPx(); var x = 0f; while (x < size.width) { drawRect(Color(0xFFE3CF9D), Offset(x, size.height - 36.dp.toPx()), Size(s, 9.dp.toPx())); x += g } }
            Row(Modifier.fillMaxHeight().widthIn(min = 340.dp).padding(start = 34.dp, end = 34.dp, bottom = 13.dp), Arrangement.spacedBy(44.dp), Alignment.Bottom) {
                all.forEachIndexed { i, x -> if (i == at) You(); val done = x.getBoolean("done"); val kind = x.getString("kind"); val rows = art.words(kind); val h = when (kind) { "castle" -> 116; "tower" -> 97; else -> 78 }
                    Column(Modifier.semantics(mergeDescendants = true) { contentDescription = x.getString("name") + if (done) ", done" else "" }, horizontalAlignment = Alignment.CenterHorizontally) {
                        Squares(rows, mapOf('p' to Color(0xFFC9D0E4), 'f' to Color(if (done) 0xFF35B44A else 0xFFEA3F2E), 'w' to Color(0xFFC4B9A5), 'W' to Color(0xFF94876F), 'k' to Deep, 'y' to Gold, 'b' to Color(0xFF8A5A2B)), Modifier.size((h * rows[0].length / rows.size).dp, h.dp)); Spacer(Modifier.height(2.dp))
                        Sign(x.getString("day"), if (done) Color(0xFF2F7D33) else Color.White, if (done) Color.White else Deep) } }
                if (at == all.size) You() } } } } }
}

/** A squad on the grass: whoever is free in front with their name, whoever is in class behind with the class over them. */
@Composable fun Mates(act: MainActivity, d: JSONObject, known: Boolean) {
    val fig = d.words("fig"); val l = d.list("members"); val busy = l.map { it.optString("now") }; val free = l.indices.filter { busy[it].isEmpty() }; val taken = l.indices - free.toSet()
    val half = if (taken.isEmpty() && free.size > 5) free.size / 2 else 0; val back = if (half > 0) free.takeLast(half) else taken; val front = if (half > 0) free.dropLast(half) else free
    val drop = remember(d.getString("cur")) { Animatable(0f) }; LaunchedEffect(d.getString("cur")) { delay(240); drop.animateTo(1f, tween(1000, easing = LinearEasing)) }
    @Composable fun Guy(i: Int, h: Int, w: Int) { val m = l[i]; val b = busy[i]; val name = m.getString("name")
        Column(Modifier.width(w.dp).press(label = name + if (!known) "" else if (b.isEmpty()) ", free" else ", in $b") { act.js("open('person/${m.getString("e")}')") }.graphicsLayer { val k = ((drop.value * 1000 - i * 60) / 330f).coerceIn(0f, 1f); translationY = -280.dp.toPx() * (1 - k * k); alpha = if (k == 0f) 0f else 1f }, horizontalAlignment = Alignment.CenterHorizontally) {
            if (b.isNotEmpty()) { Column(Modifier.clip(rememberNotch(3.dp)).background(Deep).padding(6.dp, 1.dp, 6.dp, 3.dp), horizontalAlignment = Alignment.CenterHorizontally) { Pixel(name, 15.sp, Color.White, maxLines = 1); Pixel(b, 14.sp, Gold, maxLines = 1) }; Spacer(Modifier.height(4.dp)) }
            Figure(fig, m.getString("shirt"), m.getString("cap"), Modifier.size((h * 12 / 18).dp, h.dp)); if (b.isEmpty()) { Spacer(Modifier.height(4.dp)); Sign(name, size = 15) } else { Spacer(Modifier.height(2.dp)) } } }
    @Composable fun Line(who: List<Int>, h: Int, up: Int, modifier: Modifier) { BoxWithConstraints(modifier.fillMaxWidth().padding(6.dp, 0.dp, 6.dp, up.dp)) { val w = if (who.isEmpty()) 60 else (maxWidth.value / who.size).toInt().coerceAtMost(76); val hh = h.coerceAtMost((w - 6) * 18 / 12); Row(Modifier.fillMaxWidth(), Arrangement.SpaceEvenly, Alignment.Bottom) { who.forEach { Guy(it, hh, w) } } } }
    Scene(act.pictures[d.optString("pic")], 280, 90) { Line(back, 78, 84, Modifier.align(Alignment.BottomCenter)); Line(front, 88, 14, Modifier.align(Alignment.BottomCenter)) }
}
/** You and three friends who aren't there yet. */
@Composable fun Waiting(act: MainActivity, d: JSONObject) { val fig = d.words("fig"); val me = d.optJSONObject("me")
    Scene(act.pictures[d.optString("pic")], 230, 84) { Row(Modifier.fillMaxWidth().align(Alignment.BottomCenter).padding(bottom = 14.dp), Arrangement.SpaceEvenly, Alignment.Bottom) { listOf(1, 0, 2, 3).forEach { i -> val you = i == 0 && me != null
        Column(horizontalAlignment = Alignment.CenterHorizontally) { Figure(fig, if (you) me!!.getString("shirt") else "#8d89b8", if (you) me!!.getString("cap") else "#8d89b8", Modifier.size(58.dp, 87.dp).graphicsLayer { alpha = if (you) 1f else .55f }); Spacer(Modifier.height(4.dp)); Box(Modifier.graphicsLayer { alpha = if (you) 1f else 0f }) { Sign("You", size = 15) } } } } }
}
