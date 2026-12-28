package com.thirtyatrpr.app

import android.content.Intent
import android.net.Uri
import android.provider.Settings
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.core.content.FileProvider
import org.json.JSONObject
import java.io.File
import java.net.HttpURLConnection
import java.net.URL
import kotlin.concurrent.thread

private const val NEWEST = "https://thirtyatrpr.web.app/app/latest.json"
private const val FILES = "https://github.com/yatharth1011/thirtyatrpr/releases/download/"   // the free Firebase plan refuses to host .apk files
data class Update(val code: Int, val name: String, val url: String, val news: String)

/** Our site says which version is the newest: /app/latest.json, written by android/release.sh. A test build can be pointed elsewhere. */
fun lookForUpdate(act: MainActivity, say: (String) -> Unit = {}) = if (BuildConfig.SEM1) say("This is the Semester 1 copy for debugging. It doesn't update itself.") else thread {
    val test = if (BuildConfig.TEST) act.intent.getStringExtra("newest") else null
    runCatching {
        val c = URL(test ?: NEWEST).openConnection() as HttpURLConnection; c.connectTimeout = 8000; c.readTimeout = 8000; c.useCaches = false
        val o = JSONObject(c.inputStream.bufferedReader().readText()); val u = Update(o.getInt("code"), o.getString("name"), o.getString("url"), o.optString("news"))
        if (u.code > BuildConfig.VERSION_CODE && (test != null || u.url.startsWith(FILES))) act.runOnUiThread { act.update = u; say("Version ${u.name} is ready. Close this to get it.") } else act.runOnUiThread { say("You have the newest version") }
    }.onFailure { e -> act.runOnUiThread { say(if (e is java.io.FileNotFoundException) "You have the newest version" else "Couldn't check. Try again when you're online.") } }
}

/** Downloads the new version and hands it to Android, which checks that it is signed by us and asks before installing. */
@Composable fun BoxScope.UpdateCard(act: MainActivity, u: Update) {
    var part by remember { mutableStateOf<Float?>(null) }; var said by remember { mutableStateOf(u.news) }; val k by animateFloatAsState(part ?: 0f, label = "part"); val look = LocalLook.current
    fun install(f: File) = act.startActivity(Intent(Intent.ACTION_VIEW).setDataAndType(FileProvider.getUriForFile(act, act.packageName + ".files", f), "application/vnd.android.package-archive").addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION))
    fun get() {
        if (!act.packageManager.canRequestPackageInstalls()) { said = "Allow this app to install its updates, then tap Update again."; act.startActivity(Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:" + act.packageName))); return }
        part = 0f
        thread {
            runCatching {
                val dir = File(act.cacheDir, "updates").apply { deleteRecursively(); mkdirs() }; val f = File(dir, "update.apk"); val c = URL(u.url).openConnection(); val all = c.contentLengthLong
                c.getInputStream().use { i -> f.outputStream().use { o -> val b = ByteArray(65536); var n = 0L; while (true) { val r = i.read(b); if (r < 0) break; o.write(b, 0, r); n += r; val p = if (all > 0) n / all.toFloat() else 0f; act.runOnUiThread { part = p } }; check(all <= 0 || n == all) } }
                act.runOnUiThread { part = null; install(f) }
            }.onFailure { act.runOnUiThread { part = null; said = "The download stopped. Check your connection and try again." } }
        }
    }
    Panel(Modifier.align(Alignment.TopCenter).statusBarsPadding().padding(12.dp, 56.dp, 12.dp, 0.dp).fillMaxWidth()) {
        Column(Modifier.padding(14.dp, 11.dp, 14.dp, 13.dp)) {
            Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                Column(Modifier.weight(1f)) { Pixel("Update available", 24.sp); Plain(said.ifEmpty { "Version ${u.name} is ready." }, 13.sp, look.soft) }
                if (part == null) { BlockButton("Later", fill = look.trayFrame, size = 18.sp) { act.update = null }; BlockButton("Update", size = 18.sp) { get() } } else Pixel("${(k * 100).toInt()}%", 24.sp)
            }
            if (part != null) Box(Modifier.padding(top = 9.dp).fillMaxWidth().height(10.dp).background(look.rail)) { Box(Modifier.fillMaxWidth(k).fillMaxHeight().background(Gold)) }
        }
    }
}
