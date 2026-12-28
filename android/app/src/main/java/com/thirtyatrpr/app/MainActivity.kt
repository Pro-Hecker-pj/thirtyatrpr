package com.thirtyatrpr.app

import android.annotation.SuppressLint
import android.content.Intent
import android.content.pm.ActivityInfo
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.Color as AColor
import android.net.Uri
import android.os.Bundle
import android.util.Base64
import android.webkit.JavascriptInterface
import android.webkit.RenderProcessGoneDetail
import android.webkit.WebResourceError
import android.webkit.WebResourceRequest
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.Toast
import androidx.activity.ComponentActivity
import androidx.activity.SystemBarStyle
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateMapOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.compose.ui.graphics.ImageBitmap
import androidx.compose.ui.graphics.asImageBitmap
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import org.json.JSONObject

const val HOME = "https://thirtyatrpr.web.app/home-draft-1"

/** What the page and the app say to each other. The page's side is build/phone.js. */
class Bridge(private val act: MainActivity) {
    @JavascriptInterface fun state(json: String) = act.runOnUiThread { act.day = Day.of(JSONObject(json)); act.failed = false }
    @JavascriptInterface fun picture(key: String, url: String) {
        val b = Base64.decode(url.substringAfter(','), Base64.DEFAULT)
        val img: Bitmap = BitmapFactory.decodeByteArray(b, 0, b.size) ?: return
        act.runOnUiThread { if (act.pictures.size > 60) act.pictures.clear(); act.pictures[key] = img.asImageBitmap() }
    }
}

class MainActivity : ComponentActivity() {
    var day by mutableStateOf(Day())
    var failed by mutableStateOf(false)
    val pictures = mutableStateMapOf<String, ImageBitmap>()
    var update by mutableStateOf<Update?>(null)
    lateinit var web: WebView
    private lateinit var home: String

    fun js(call: String, then: (String) -> Unit = {}) = web.evaluateJavascript("window.PHONE&&PHONE.$call") { then(it ?: "") }
    /** While something native moves, the campus keeps its last picture, so the phone's graphics are all ours. */
    private val moving = mutableSetOf<String>()
    fun hold(who: String, on: Boolean) { val was = moving.isNotEmpty(); if (on) moving.add(who) else moving.remove(who); if (moving.isNotEmpty() != was) js("hold(${!was})") }
    fun reload() { failed = false; web.loadUrl(home) }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(saved: Bundle?) {
        super.onCreate(saved)
        enableEdgeToEdge(SystemBarStyle.dark(AColor.TRANSPARENT), SystemBarStyle.dark(AColor.TRANSPARENT))
        home = (if (BuildConfig.TEST) intent.getStringExtra("page") else null) ?: HOME
        val host = Uri.parse(home).host
        if (BuildConfig.TEST) WebView.setWebContentsDebuggingEnabled(true)
        web = WebView(this).apply {
            setBackgroundColor(AColor.rgb(111, 195, 255))
            overScrollMode = WebView.OVER_SCROLL_NEVER
            isVerticalScrollBarEnabled = false
            settings.javaScriptEnabled = true
            settings.domStorageEnabled = true
            settings.textZoom = 100
            settings.allowFileAccess = false
            settings.allowContentAccess = false
            addJavascriptInterface(Bridge(this@MainActivity), "ThirtyApp")
            webViewClient = object : WebViewClient() {
                override fun shouldOverrideUrlLoading(v: WebView, r: WebResourceRequest): Boolean {
                    if (!r.isForMainFrame || r.url.host == host) return false
                    if (r.url.path.orEmpty().startsWith("/__/auth")) Toast.makeText(this@MainActivity, "Signing in with Google isn't in the app yet. Use the website for now.", Toast.LENGTH_LONG).show()
                    else if (r.url.scheme == "https" || r.url.scheme == "http") runCatching { startActivity(Intent(Intent.ACTION_VIEW, r.url)) }
                    return true
                }
                override fun onRenderProcessGone(v: WebView, d: RenderProcessGoneDetail): Boolean { recreate(); return true }   // short of memory: start again instead of closing
                override fun onReceivedError(v: WebView, r: WebResourceRequest, e: WebResourceError) { if (r.isForMainFrame) { failed = true; day = Day() } }
            }
            loadUrl(home)
        }
        lookForUpdate(this)
        setContent { App(this) }
    }

    /** The walking game takes the whole screen, sideways. */
    fun wide(on: Boolean) {
        requestedOrientation = if (on) ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE else ActivityInfo.SCREEN_ORIENTATION_UNSPECIFIED
        WindowCompat.getInsetsController(window, window.decorView).run {
            systemBarsBehavior = WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
            if (on) hide(WindowInsetsCompat.Type.systemBars()) else show(WindowInsetsCompat.Type.systemBars())
        }
    }

    override fun onPause() { super.onPause(); web.onPause() }
    override fun onResume() { super.onResume(); web.onResume(); moving.clear(); js("hold(false)") }
    override fun onDestroy() { web.destroy(); super.onDestroy() }
}
