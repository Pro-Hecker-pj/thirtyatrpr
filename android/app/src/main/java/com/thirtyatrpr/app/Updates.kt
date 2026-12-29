package com.thirtyatrpr.app

import androidx.compose.foundation.layout.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import org.json.JSONObject
import java.net.HttpURLConnection
import java.net.URL
import kotlin.concurrent.thread

private const val SITE = "https://thirtyatrpr.web.app/"
data class Update(val code: Int, val name: String, val url: String, val news: String)

/** Our site says which version is the newest: /app/latest.json, written by android/release.sh. A test build can be pointed elsewhere. */
fun lookForUpdate(act: MainActivity, say: (String) -> Unit = {}) = if (BuildConfig.SEM1) say("This is the Semester 1 copy for debugging. It doesn't update itself.") else thread {
    val test = if (BuildConfig.TEST) act.intent.getStringExtra("newest") else null
    runCatching {
        val c = URL(test ?: (SITE + "app/latest.json")).openConnection() as HttpURLConnection; c.connectTimeout = 8000; c.readTimeout = 8000; c.useCaches = false
        val o = JSONObject(c.inputStream.bufferedReader().readText()); val u = Update(o.getInt("code"), o.getString("name"), o.getString("url"), o.optString("news"))
        if (u.code > BuildConfig.VERSION_CODE && (test != null || u.url.startsWith(SITE))) act.runOnUiThread { act.update = u; say("Version ${u.name} is ready. Close this to get it.") } else act.runOnUiThread { say("You have the newest version") }
    }.onFailure { e -> act.runOnUiThread { say(if (e is java.io.FileNotFoundException) "You have the newest version" else "Couldn't check. Try again when you're online.") } }
}

/** Opens the download page in the browser: it needs the institute's Google sign-in, which Google doesn't allow inside an app's own page. */
@Composable fun BoxScope.UpdateCard(act: MainActivity, u: Update) {
    Panel(Modifier.align(Alignment.TopCenter).statusBarsPadding().padding(12.dp, 56.dp, 12.dp, 0.dp).fillMaxWidth()) {
        Row(Modifier.padding(14.dp, 11.dp, 14.dp, 13.dp), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            Column(Modifier.weight(1f)) { Pixel("Update available", 24.sp); Plain(u.news.ifEmpty { "Version ${u.name} is ready." }, 13.sp, LocalLook.current.soft) }
            BlockButton("Later", fill = LocalLook.current.trayFrame, size = 18.sp) { act.update = null }; BlockButton("Update", size = 18.sp) { act.update = null; act.visit(u.url) }
        }
    }
}
