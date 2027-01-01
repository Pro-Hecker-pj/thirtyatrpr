package com.thirtyatrpr.app

import androidx.compose.ui.draw.drawWithContent
import android.content.ContentProvider
import android.content.ContentValues
import android.content.Context
import android.content.Intent
import android.content.UriMatcher
import android.content.res.AssetFileDescriptor
import android.database.Cursor
import android.database.MatrixCursor
import android.graphics.BitmapFactory
import android.net.Uri
import android.os.ParcelFileDescriptor
import android.util.Base64
import androidx.activity.compose.BackHandler
import androidx.compose.animation.core.*
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.grid.items
import androidx.compose.foundation.text.BasicText
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.ImageBitmap
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.SpanStyle
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.buildAnnotatedString
import androidx.compose.ui.text.withStyle
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import org.json.JSONArray
import org.json.JSONObject
import java.io.File

/** Your stickers for WhatsApp: drawn by the page with your own character, kept here, and handed over by StickerShelf. */
object Stickers {
    const val PACK = "you"; const val NAME = "THIRTY@RPR"
    class One(val id: String, val emoji: String, val words: String, val picture: ImageBitmap)
    var all by mutableStateOf<List<One>>(emptyList()); var of by androidx.compose.runtime.mutableIntStateOf(23); var ready by mutableStateOf(false); var failed by mutableStateOf(false)
    fun dir(c: Context) = File(c.filesDir, "stickers"); private fun fresh(c: Context) = File(c.filesDir, "stickers.new")
    fun list(c: Context): JSONObject? = runCatching { JSONObject(File(dir(c), "pack.json").readText()) }.getOrNull()
    /** The WhatsApp on this phone, or nothing. */
    fun whatsapp(c: Context) = listOf("com.whatsapp", "com.whatsapp.w4b").firstOrNull { p -> runCatching { c.packageManager.getPackageInfo(p, 0) }.isSuccess }.orEmpty()
    private fun picture(f: File) = BitmapFactory.decodeFile(f.path, BitmapFactory.Options().apply { inSampleSize = 2 })?.asImageBitmap()
    /** What was drawn before shows at once; the page then draws them again if you look different now. */
    fun open(act: MainActivity) {
        failed = false; val had = list(act); if (!ready && all.isEmpty() && had != null) { val l = had.list("all").mapNotNull { o -> picture(File(dir(act), o.getString("id") + ".webp"))?.let { One(o.getString("id"), o.getString("emoji"), o.getString("words"), it) } }; act.runOnUiThread { if (all.isEmpty()) { all = l; of = l.size } } }
        act.runOnUiThread { act.js("stickers(${JSONObject.quote(had?.optString("key").orEmpty())})") }
    }
    private val got = ArrayList<JSONObject>()
    fun start(act: MainActivity, n: Int) { got.clear(); fresh(act).deleteRecursively(); fresh(act).mkdirs(); act.runOnUiThread { all = emptyList(); of = n; ready = false } }
    fun take(act: MainActivity, id: String, url: String, emoji: String, words: String) {
        if (!Regex("[a-z-]{2,30}").matches(id)) return; val f = File(fresh(act), id + if (id == "tray") ".png" else ".webp"); runCatching { f.writeBytes(Base64.decode(url.substringAfter(','), Base64.DEFAULT)) }.onFailure { return }
        if (id == "tray") return; got += JSONObject().put("id", id).put("emoji", emoji).put("words", words); val p = picture(f) ?: return; act.runOnUiThread { all = all + One(id, emoji, words, p) }
    }
    /** The new set takes the old one's place only when it is whole. */
    fun done(act: MainActivity, key: String) {
        if (key.isNotEmpty() && got.isNotEmpty()) { val n = (list(act)?.optInt("n") ?: 0) + 1; File(fresh(act), "pack.json").writeText(JSONObject().put("key", key).put("n", n).put("all", JSONArray(got)).toString()); dir(act).deleteRecursively(); fresh(act).renameTo(dir(act)); act.contentResolver.notifyChange(Uri.parse("content://${act.packageName}.stickers/metadata"), null) }
        got.clear(); val whole = list(act) != null; act.runOnUiThread { failed = key.isEmpty(); ready = whole && key.isNotEmpty() }
    }
    /** WhatsApp's own question: add this pack? */
    fun ask(act: MainActivity): Intent? { val w = whatsapp(act); if (w.isEmpty() || list(act) == null) return null
        return Intent("com.whatsapp.intent.action.ENABLE_STICKER_PACK").setPackage(w).putExtra("sticker_pack_id", PACK).putExtra("sticker_pack_authority", "${act.packageName}.stickers").putExtra("sticker_pack_name", NAME) }
}

/** What WhatsApp reads the stickers through, in the columns it asks for. Only WhatsApp may read it. */
class StickerShelf : ContentProvider() {
    private val m = UriMatcher(UriMatcher.NO_MATCH)
    override fun onCreate(): Boolean { val a = "${context!!.packageName}.stickers"; m.addURI(a, "metadata", 1); m.addURI(a, "metadata/*", 1); m.addURI(a, "stickers/*", 2); m.addURI(a, "stickers_asset/*/*", 3); return true }
    override fun query(u: Uri, p: Array<String>?, s: String?, a: Array<String>?, o: String?): Cursor {
        val l = Stickers.list(context!!)
        if (m.match(u) == 1) return MatrixCursor(arrayOf("sticker_pack_identifier", "sticker_pack_name", "sticker_pack_publisher", "sticker_pack_icon", "android_play_store_link", "ios_app_download_link", "sticker_pack_publisher_email", "sticker_pack_publisher_website", "sticker_pack_privacy_policy_website", "sticker_pack_license_agreement_website", "image_data_version", "whatsapp_will_not_cache_stickers", "animated_sticker_pack")).apply {
            if (l != null && (u.pathSegments.size == 1 || u.lastPathSegment == Stickers.PACK)) addRow(arrayOf<Any>(Stickers.PACK, Stickers.NAME, "THIRTY@RPR", "tray.png", "", "", "", "https://thirtyatrpr.web.app", "", "", "${l.getInt("n")}", 0, 0)) }
        if (m.match(u) == 2) return MatrixCursor(arrayOf("sticker_file_name", "sticker_emoji", "sticker_accessibility_text")).apply { if (u.lastPathSegment == Stickers.PACK) l?.list("all")?.forEach { addRow(arrayOf<Any>(it.getString("id") + ".webp", it.getString("emoji"), it.getString("words"))) } }
        throw IllegalArgumentException("Unknown: $u")
    }
    override fun openAssetFile(u: Uri, mode: String): AssetFileDescriptor? {
        val n = u.lastPathSegment.orEmpty(); if (m.match(u) != 3 || u.pathSegments[1] != Stickers.PACK || !Regex("[a-z-]{2,30}\\.(webp|png)").matches(n)) return null
        return AssetFileDescriptor(ParcelFileDescriptor.open(File(Stickers.dir(context!!), n), ParcelFileDescriptor.MODE_READ_ONLY), 0, AssetFileDescriptor.UNKNOWN_LENGTH)
    }
    override fun getType(u: Uri): String? = when (m.match(u)) { 1 -> if (u.pathSegments.size == 1) "vnd.android.cursor.dir/vnd.${u.authority}.metadata" else "vnd.android.cursor.item/vnd.${u.authority}.metadata"; 2 -> "vnd.android.cursor.dir/vnd.${u.authority}.stickers"; 3 -> if (u.lastPathSegment.orEmpty().endsWith("png")) "image/png" else "image/webp"; else -> null }
    override fun insert(u: Uri, v: ContentValues?): Uri? = null
    override fun delete(u: Uri, s: String?, a: Array<String>?) = 0
    override fun update(u: Uri, v: ContentValues?, s: String?, a: Array<String>?) = 0
}

private val NIGHT = listOf(Color(0xFF15133A), Color(0xFF2B2470), Color(0xFF6A3FA8), Color(0xFFE4689A), Color(0xFFFFB25E))

/** Behind our name at the top: a small sky of its own, and two things to do. */
@Composable fun Egg(act: MainActivity) {
    val on = act.egg.isNotEmpty(); var shown by remember { mutableStateOf("") }; if (on) shown = act.egg
    val k = remember { Animatable(0f) }; LaunchedEffect(on) { k.animateTo(if (on) 1f else 0f, if (on) spring(.78f, 300f) else tween(190)); if (!on) shown = "" }
    DisposableEffect(on) { if (on) act.hold("egg", true); onDispose { act.hold("egg", false) } }
    if (shown.isEmpty()) return
    BackHandler(on) { act.egg = if (act.egg == "stickers") "menu" else "" }
    Box(Modifier.fillMaxSize().graphicsLayer { alpha = (k.value * 1.4f).coerceIn(0f, 1f) }.background(Brush.verticalGradient(NIGHT)).clickable(remember { MutableInteractionSource() }, null) { if (act.egg == "menu") act.egg = "" }) {
        Sparks(Modifier.fillMaxSize())
        if (shown == "stickers") Shelf(act) else Menu(act, { k.value })
    }
}

/** Square stars drifting up the sky. They are only moved, never laid out again, so it stays smooth. */
@Composable private fun Sparks(modifier: Modifier) {
    val t by rememberInfiniteTransition(label = "sky").animateFloat(0f, 1f, infiniteRepeatable(tween(24_000, easing = LinearEasing)), label = "t")
    val dots = remember { val r = java.util.Random(30); List(64) { floatArrayOf(r.nextFloat(), r.nextFloat(), 1f + r.nextInt(3), r.nextInt(4).toFloat(), r.nextFloat()) } }; val cs = remember { listOf(Color.White, Gold, Color(0xFFFFB3D6), Color(0xFF9FE0FF)) }
    Canvas(modifier) { dots.forEach { d -> val y = ((d[1] - t * d[2] + 3f) % 1f) * size.height; val z = d[2] * 1.9.dp.toPx(); val blink = .35f + .65f * kotlin.math.abs(kotlin.math.sin((t * 24 * d[2] + d[4] * 6.28f).toDouble())).toFloat(); drawRect(cs[d[3].toInt()], Offset(d[0] * size.width, y), Size(z, z), alpha = blink * (1f - y / size.height * .7f)) } }
}

@Composable private fun Name(size: Int) { val name = buildAnnotatedString { append("THIRTY"); withStyle(SpanStyle(Gold)) { append("@") }; append("RPR") }
    Box { for ((x, y) in listOf(4 to 5, 2 to 5, 0 to 5, 4 to 0, -2 to 0, 0 to -2, -2 to 4)) BasicText(name.text, Modifier.offset(x.dp, y.dp), TextStyle(Deep, size.sp, fontFamily = Pix), maxLines = 1, softWrap = false); BasicText(name, style = TextStyle(Color.White, size.sp, fontFamily = Pix), maxLines = 1, softWrap = false) } }

@Composable private fun Menu(act: MainActivity, k: () -> Float) {
    val bob by rememberInfiniteTransition(label = "bob").animateFloat(-1f, 1f, infiniteRepeatable(tween(1700, easing = FastOutSlowInEasing), RepeatMode.Reverse), label = "b")
    BoxWithConstraints(Modifier.fillMaxSize().systemBarsPadding().padding(20.dp), Alignment.Center) {
        val side = maxWidth > maxHeight; val name = minOf(64f, maxWidth.value / 6.1f).toInt()
        Column(horizontalAlignment = Alignment.CenterHorizontally, verticalArrangement = Arrangement.spacedBy(if (side) 14.dp else 22.dp)) {
            Box(Modifier.graphicsLayer { scaleX = .5f + .5f * k(); scaleY = scaleX; translationY = bob * 5.dp.toPx(); rotationZ = bob * 1.2f }) { Name(name) }
            val play = @Composable { m: Modifier -> BigChoice(act, "PLAY GAME", R.drawable.at_day_sab, "cheer", Color(0xFF35B44A), m.graphicsLayer { translationX = (1 - k()) * -size.width }) { act.egg = ""; act.js("game()") } }
            val paste = @Composable { m: Modifier -> BigChoice(act, "WHATSAPP STICKERS", R.drawable.at_eve_lhc, "thumb", Color(0xFFF0559B), m.graphicsLayer { translationX = (1 - k()) * size.width }) { act.egg = "stickers" } }
            if (side) Row(Modifier.widthIn(max = 760.dp), Arrangement.spacedBy(16.dp)) { play(Modifier.weight(1f)); paste(Modifier.weight(1f)) } else { play(Modifier.widthIn(max = 440.dp).fillMaxWidth()); paste(Modifier.widthIn(max = 440.dp).fillMaxWidth()) }
        }
    }
}

/** A big block: a place on campus, you in front of it, and what it does. */
@Composable private fun BigChoice(act: MainActivity, words: String, scene: Int, pose: String, tint: Color, modifier: Modifier, go: () -> Unit) {
    val me = remember(pose) { runCatching { BitmapFactory.decodeFile(Poster.file(act, pose).path)?.asImageBitmap() }.getOrNull() }
    Box(modifier.press(sink = 5.dp, label = words, onClick = go).clip(rememberNotch(7.dp)).background(Color.White).padding(5.dp, 5.dp, 5.dp, 10.dp)) {
        Column(Modifier.clip(rememberNotch(4.dp))) {
            Box(Modifier.fillMaxWidth().height(148.dp)) { Image(painterResource(scene), null, Modifier.fillMaxSize(), contentScale = ContentScale.Crop); if (me != null) Image(me, null, Modifier.align(Alignment.BottomCenter).fillMaxHeight(.97f), contentScale = ContentScale.FillHeight) }
            Box(Modifier.fillMaxWidth().background(tint).lit(f = 6.dp).padding(12.dp, 9.dp, 12.dp, 14.dp), Alignment.Center) { for ((x, y) in listOf(2 to 3, 0 to 3, 2 to 0)) Pixel(words, 30.sp, Deep.copy(alpha = .55f), Modifier.offset(x.dp, y.dp), 1); Pixel(words, 30.sp, Color.White, maxLines = 1) }
        }
    }
}

/** Your stickers, each popping in as it is drawn, and the button that hands them to WhatsApp. */
/** The stickers melt away at the top and the bottom as they scroll, never a hard cut. */
private fun Modifier.soft() = graphicsLayer { compositingStrategy = androidx.compose.ui.graphics.CompositingStrategy.Offscreen }.drawWithContent {
    drawContent(); val t = 16.dp.toPx() / size.height; val b = 26.dp.toPx() / size.height
    drawRect(androidx.compose.ui.graphics.Brush.verticalGradient(0f to Color.Transparent, t to Color.Black, 1f - b to Color.Black, 1f to Color.Transparent), blendMode = androidx.compose.ui.graphics.BlendMode.DstIn)
}

@Composable private fun Shelf(act: MainActivity) {
    val go = rememberCoroutineScope(); LaunchedEffect(Unit) { delay(260); act.hold("egg", false); kotlinx.coroutines.withContext(kotlinx.coroutines.Dispatchers.IO) { Stickers.open(act) } }
    Column(Modifier.fillMaxSize().systemBarsPadding().padding(horizontal = 14.dp), horizontalAlignment = Alignment.CenterHorizontally) {
        Box(Modifier.padding(top = 14.dp, bottom = 4.dp)) { for ((x, y) in listOf(3 to 4, 0 to 4, 3 to 0, -1 to 0, 0 to -1)) Pixel("You, on campus", 40.sp, Deep, Modifier.offset(x.dp, y.dp), 1); Pixel("You, on campus", 40.sp, Color.White, maxLines = 1) }
        LazyVerticalGrid(GridCells.Adaptive(150.dp), Modifier.weight(1f).widthIn(max = 900.dp).soft(), contentPadding = PaddingValues(0.dp, 16.dp, 0.dp, 26.dp), horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
            items(Stickers.all, key = { it.id }) { s -> val pop = remember(s.picture) { Animatable(.3f) }; LaunchedEffect(s.picture) { pop.animateTo(1f, spring(.55f, 420f)) }; Image(s.picture, s.words, Modifier.fillMaxWidth().aspectRatio(1f).graphicsLayer { scaleX = pop.value; scaleY = pop.value }) }
        }
        val n = Stickers.all.size
        when {
            Stickers.failed -> BlockButton("Try again", Modifier.padding(bottom = 12.dp).widthIn(max = 440.dp).fillMaxWidth(), Gold, Deep, 26.sp) { go.launch(kotlinx.coroutines.Dispatchers.IO) { Stickers.open(act) } }
            Stickers.ready -> BlockButton("Add to WhatsApp", Modifier.padding(bottom = 12.dp).widthIn(max = 440.dp).fillMaxWidth(), Grass, Deep, 26.sp) { act.paste() }
            else -> Box(Modifier.padding(bottom = 12.dp).widthIn(max = 440.dp).fillMaxWidth().height(52.dp).clip(rememberNotch(4.dp)).background(Deep)) { val f by animateFloatAsState(n / Stickers.of.coerceAtLeast(1).toFloat(), label = "drawn"); Box(Modifier.fillMaxSize().graphicsLayer { scaleX = f; transformOrigin = androidx.compose.ui.graphics.TransformOrigin(0f, .5f) }.background(Color(0xFFF0559B)).lit()); Pixel("Drawing you: $n of ${Stickers.of}", 24.sp, Color.White, Modifier.align(Alignment.Center), 1) }
        }
    }
}
