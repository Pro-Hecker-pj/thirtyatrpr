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

/** The campus is the map: this sits under it, finds places on it, and walks you there. */
@Composable fun CampusMap(act: MainActivity, link: NestedScrollConnection, box: ColumnScope) = with(box) {
    val d = act.panes["map"]?.d; val look = LocalLook.current; val list = rememberLazyListState(); val go = rememberCoroutineScope(); val keys = androidx.compose.ui.platform.LocalFocusManager.current
    var q by remember { mutableStateOf("") }; var start by remember { mutableStateOf(false) }
    fun show(call: String) { keys.clearFocus(); q = ""; start = false; act.low++; act.js(call); go.launch { list.scrollToItem(0) } }
    SheetList(act, link, list) {
        if (d == null) return@SheetList
        val to = d.getString("to"); val from = d.getString("from"); val say = d.getString("say"); val all = d.list("all").filter { q.isBlank() || it.getString("name").contains(q.trim(), true) || it.getString("also").contains(q.trim(), true) }
        item(key = "find") { Field(q, if (start) "Start from where?" else "Find a place", Modifier.onFocusChanged { if (it.isFocused) act.high++ }, one = true, plain = true, onDone = { all.firstOrNull()?.let { show((if (start) "from('" else "place('") + it.getString("id") + "')") } }) { q = it }; Spacer(Modifier.height(12.dp)) }
        if (start) item(key = "start") { Row(Modifier.padding(bottom = 4.dp), Arrangement.spacedBy(8.dp)) { BlockButton("Where I am", size = 18.sp) { show("tap({act:'here'})") }; BlockButton("Cancel", size = 18.sp, fill = look.trayFrame) { start = false } } }
        else if (q.isBlank()) item(key = "trip") {
            Column(Modifier.fillMaxWidth().clip(rememberNotch(5.dp)).background(look.well2).padding(14.dp, 11.dp, 14.dp, 14.dp)) {
                if (to.isEmpty()) { Pixel("Where to?", 25.sp); Plain("Pick a place and the campus goes there.", color = look.soft) }
                else {
                    Pixel(to, 25.sp); val far = d.getString("far"); if (far.isNotEmpty()) Plain(far, color = look.soft)
                    Row(Modifier.padding(top = 6.dp, bottom = 10.dp), verticalAlignment = Alignment.CenterVertically) { Plain(if (from.isEmpty()) "Starting from?" else "From $from", weight = 700, modifier = Modifier.weight(1f)); BlockButton(if (from.isEmpty()) "Choose" else "Change", size = 17.sp, fill = look.trayFrame) { start = true } }
                    if (d.optBoolean("ok")) BlockButton("Walk there") { show("tap({act:'walk'})") }
                }
                if (to.isEmpty() || !d.optBoolean("here")) { Spacer(Modifier.height(10.dp)); BlockButton("Show where I am", size = 18.sp, fill = look.trayFrame) { show("tap({act:'here'})") } }
                Plain(say.ifEmpty { "Your location is only used on this phone, and is never sent to us." }, 13.sp, look.soft, modifier = Modifier.padding(top = 8.dp))
            }
        }
        if (all.isEmpty()) item { Plain("No place by that name.", color = look.soft) }
        listOf("Hostels", "Eat", "Study", "Play", "Around campus").forEach { kind ->
            val l = all.filter { it.getString("kind") == kind }
            if (l.isNotEmpty()) item(key = kind) {
                Heading(kind)
                FlowRow(horizontalArrangement = Arrangement.spacedBy(7.dp), verticalArrangement = Arrangement.spacedBy(7.dp)) {
                    l.forEach { x -> val id = x.getString("id"); val on = id == d.optString(if (start) "a" else "b")
                        Box(Modifier.press { show((if (start) "from('" else "place('") + id + "')") }.clip(rememberNotch(4.dp)).background(if (on) Gold else look.well).lit(Color(0x33FFFFFF), Color(0x22000000), 3.dp, 4.dp).padding(11.dp, 8.dp, 11.dp, 12.dp)) { Plain(x.getString("name"), 14.sp, if (on) Deep else look.ink, 700, maxLines = 1) } }
                }
            }
        }
        if (q.isBlank() && !start) {
            item { Heading("The flat maps"); Plain("The team is choosing between two. They open in your browser.", color = look.soft); Spacer(Modifier.height(10.dp)); Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) { listOf(1, 2).forEach { n -> BlockButton("Map $n", size = 18.sp) { runCatching { act.startActivity(android.content.Intent(android.content.Intent.ACTION_VIEW, android.net.Uri.parse("https://thirtyatrpr.web.app/map-draft-$n"))) } } } } }
            item { Heading("Where it comes from"); Plain("Weather by Open-Meteo. The land around the campus comes from ESA WorldCover 2021 (CC BY 4.0, contains modified Copernicus Sentinel data) and the hills from Terrain Tiles.", 13.sp, look.soft) }
        }
    }
}
