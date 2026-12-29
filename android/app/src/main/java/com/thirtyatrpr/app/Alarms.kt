package com.thirtyatrpr.app

import android.annotation.SuppressLint
import android.app.AlarmManager
import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.app.job.JobInfo
import android.app.job.JobParameters
import android.app.job.JobScheduler
import android.app.job.JobService
import android.content.BroadcastReceiver
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.os.Build
import android.os.Handler
import android.os.Looper
import android.webkit.JavascriptInterface
import android.webkit.WebView
import org.json.JSONObject
import java.time.Instant
import java.time.ZoneId
import java.time.format.DateTimeFormatter
import java.util.Locale

/** One class to come, in milliseconds. */
data class Coming(val start: Long, val end: Long, val title: String, val where: String)

/**
 * Reminders before class. The page works out the next two weeks (build/phone.js, plan) and they are kept here, so the phone needs no connection
 * to remind you. One alarm is set at a time: the next. Every few hours, when there is a connection, the page is asked again for changes.
 */
object Alarms {
    private const val CHANNEL = "classes"; private const val JOB = 30; private const val MIN = 60_000L
    private fun kept(c: Context) = c.getSharedPreferences("alarms", Context.MODE_PRIVATE)
    /** Minutes before a class, or 0 for none. */
    fun lead(c: Context) = kept(c).getInt("lead", 0)
    fun lead(c: Context, m: Int) { kept(c).edit().putInt("lead", m).putLong("done", System.currentTimeMillis()).apply(); plan(c); watch(c) }
    fun known(c: Context) = said(c)?.optBoolean("known") ?: false
    fun save(c: Context, plan: String) { kept(c).edit().putString("plan", plan).commit(); plan(c); Attend.plan(c) }
    fun page(c: Context, url: String?) = kept(c).edit().putString("page", url).apply()
    fun page(c: Context) = (if (BuildConfig.TEST) kept(c).getString("page", null) else null) ?: if (BuildConfig.SEM1) "$HOME?data=sem1" else HOME

    fun said(c: Context) = runCatching { JSONObject(kept(c).getString("plan", null)!!) }.getOrNull()
    fun coming(c: Context) = said(c)?.list("all").orEmpty().map { Coming(it.getLong("s"), it.getLong("e"), it.getString("title"), it.getString("where")) }.sortedBy { it.start }
    /** The next reminder, for the settings. */
    fun next(c: Context): Coming? { val l = lead(c) * MIN; val now = System.currentTimeMillis(); return if (l == 0L) null else coming(c).firstOrNull { it.start - l > now } }

    private fun ring(c: Context) = PendingIntent.getBroadcast(c, 1, Intent(c, Bell::class.java).setAction(Bell.RING), PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
    /** Sets the phone's alarm for the next reminder, in place of the one before. */
    fun plan(c: Context) {
        val am = c.getSystemService(AlarmManager::class.java); am.cancel(ring(c)); val x = next(c) ?: return; val at = x.start - lead(c) * MIN
        if (Build.VERSION.SDK_INT < 31 || am.canScheduleExactAlarms()) am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, ring(c)) else am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, ring(c))
    }

    /** Says every class whose reminder is due and that hasn't begun, each once, and sets the next alarm. */
    fun ringNow(c: Context) {
        val l = lead(c) * MIN; val now = System.currentTimeMillis(); val done = kept(c).getLong("done", 0)
        if (l > 0) { coming(c).filter { it.start - l in (done + 1)..now && it.start > now - MIN }.forEach { tell(c, it, now) }; kept(c).edit().putLong("done", now).apply() }
        plan(c)
    }
    private fun hour(t: Long) = Instant.ofEpochMilli(t).atZone(ZoneId.systemDefault()).let { time(it.hour * 60 + it.minute) }
    private fun tell(c: Context, x: Coming, now: Long) {
        val nm = c.getSystemService(NotificationManager::class.java); nm.createNotificationChannel(NotificationChannel(CHANNEL, "Class reminders", NotificationManager.IMPORTANCE_HIGH).apply { description = "A few minutes before each class" })
        val left = ((x.start - now + MIN / 2) / MIN).toInt(); val checked = said(c)?.optLong("at") ?: 0L
        val words = listOf(x.where, "${hour(x.start)} to ${hour(x.end)}").filter { it.isNotBlank() }.joinToString(", ")
        val old = if (now - checked > 6 * 60 * MIN) "\nLast checked for changes " + Instant.ofEpochMilli(checked).atZone(ZoneId.systemDefault()).format(DateTimeFormatter.ofPattern("d MMMM", Locale.UK)) + ", " + hour(checked) else ""
        val open = PendingIntent.getActivity(c, 2, Intent(c, MainActivity::class.java).putExtra("open", "timetable"), PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
        nm.notify((x.start / MIN).toInt() + x.title.hashCode(), Notification.Builder(c, CHANNEL).setSmallIcon(R.drawable.bell).setColor(0xFF1F62B8.toInt()).setContentTitle(if (left > 0) "In $left min: ${x.title}" else "Now: ${x.title}").setContentText(words)
            .setStyle(Notification.BigTextStyle().bigText(words + old)).setCategory(Notification.CATEGORY_REMINDER).setVisibility(Notification.VISIBILITY_PUBLIC).setShowWhen(false).setAutoCancel(true).setTimeoutAfter((x.end - now).coerceAtLeast(MIN)).setContentIntent(open).build())
    }

    /** Looks for changes to the timetable every three hours, while reminders or automatic attendance are on. */
    fun watch(c: Context) {
        val js = c.getSystemService(JobScheduler::class.java); if (lead(c) == 0 && !Attend.on(c)) return js.cancel(JOB)
        if (js.getPendingJob(JOB) == null) js.schedule(JobInfo.Builder(JOB, ComponentName(c, Checker::class.java)).setRequiredNetworkType(JobInfo.NETWORK_TYPE_ANY).setPeriodic(180 * MIN).setPersisted(true).build())
    }
}

/** The alarm itself, and everything that would lose it: a restart, an update of the app, a changed clock. */
class Bell : BroadcastReceiver() {
    override fun onReceive(c: Context, i: Intent) { if (i.action in listOf(RING, Intent.ACTION_BOOT_COMPLETED, Intent.ACTION_MY_PACKAGE_REPLACED, Intent.ACTION_TIME_CHANGED, Intent.ACTION_TIMEZONE_CHANGED)) { Alarms.ringNow(c.applicationContext); Attend.plan(c.applicationContext); Alarms.watch(c.applicationContext); if (i.action == Intent.ACTION_MY_PACKAGE_REPLACED) Updater.replaced(c.applicationContext); Updater.watch(c.applicationContext) } }
    companion object { const val RING = "com.thirtyatrpr.app.RING" }
}

/** Opens the page unseen and without its campus, waits for the coming classes, and closes it. */
class Checker : JobService() {
    private var web: WebView? = null; private val main = Handler(Looper.getMainLooper())
    @SuppressLint("SetJavaScriptEnabled")
    override fun onStartJob(p: JobParameters): Boolean {
        if (Alarms.lead(this) == 0 && !Attend.on(this)) return false
        val end = Runnable { shut(); jobFinished(p, false) }
        val w = runCatching { WebView(applicationContext) }.getOrNull() ?: return false; web = w
        w.settings.javaScriptEnabled = true; w.settings.domStorageEnabled = true; w.settings.allowFileAccess = false; w.settings.allowContentAccess = false
        w.addJavascriptInterface(object { @JavascriptInterface fun plan(json: String) { main.post { if (web != null) { Alarms.save(applicationContext, json); main.removeCallbacksAndMessages(null); main.post(end) } } }; @JavascriptInterface fun state(json: String) {}; @JavascriptInterface fun screens() = "timetable"; @JavascriptInterface fun picture(k: String, url: String) {} }, "ThirtyApp")
        val page = Alarms.page(this); w.loadUrl(page + (if ('?' in page) "&" else "?") + "plan"); main.postDelayed(end, 45_000); return true
    }
    private fun shut() { main.removeCallbacksAndMessages(null); web?.destroy(); web = null }
    override fun onStopJob(p: JobParameters): Boolean { shut(); return true }
}
