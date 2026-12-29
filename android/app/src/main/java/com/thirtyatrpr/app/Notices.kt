package com.thirtyatrpr.app

import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.Canvas
import android.graphics.Paint
import android.graphics.drawable.Icon
import androidx.compose.ui.graphics.toArgb
import org.json.JSONArray
import org.json.JSONObject
import java.time.DayOfWeek
import java.time.Instant
import java.time.LocalDate
import java.time.ZoneId
import java.time.format.DateTimeFormatter
import java.util.Locale

private const val MIN = 60_000L
private const val HOUR = 60 * MIN

/** Something to say at a time, unless it is already too late for it. */
class Due(val at: Long, val until: Long, val say: (Context) -> Unit)

/**
 * What the phone tells you besides the reminder before class: a changed room, time or class, what tomorrow looks like, and the exams coming up. Each has its own switch.
 * Everything is worked out here from the plan the page left (Alarms), so it needs no connection. Nothing is said between 11 at night and 7 in the morning.
 */
object Notices {
    val KINDS = listOf("changes", "tomorrow", "exams")
    val ZONE: ZoneId = ZoneId.of("Asia/Kolkata")
    private fun kept(c: Context) = c.getSharedPreferences("notices", Context.MODE_PRIVATE)
    fun on(c: Context, kind: String) = kept(c).getBoolean(kind, false)
    fun all(c: Context) = KINDS.filter { on(c, it) }.toSet()
    fun set(c: Context, on: Set<String>) { kept(c).edit().apply { KINDS.forEach { putBoolean(it, it in on) } }.putBoolean("asked", true).apply(); if ("changes" !in on) kept(c).edit().remove("wait").apply() }
    fun asked(c: Context) = kept(c).getBoolean("asked", false)
    fun asked(c: Context, yes: Boolean) = kept(c).edit().putBoolean("asked", yes).apply()

    private fun at(t: Long) = Instant.ofEpochMilli(t).atZone(ZONE)
    private fun ms(d: LocalDate, h: Int) = d.atTime(h, 0).atZone(ZONE).toInstant().toEpochMilli()
    fun hour(t: Long) = at(t).let { time(it.hour * 60 + it.minute) }
    private fun long(d: LocalDate) = d.format(DateTimeFormatter.ofPattern("EEE d MMM", Locale.UK))
    /** "today", "tomorrow", or the day and date. */
    private fun day(d: LocalDate, now: Long) = at(now).toLocalDate().let { if (d == it) "today" else if (d == it.plusDays(1)) "tomorrow" else long(d) }
    private fun many(n: Int, one: String, more: String) = if (n == 1) "1 $one" else "$n $more"
    private fun big(s: String) = s.replaceFirstChar { it.uppercase() }

    /* ---- what is due, and when ---- */
    fun due(c: Context): List<Due> {
        val o = Alarms.said(c) ?: return emptyList(); val out = ArrayList<Due>(); val l = Alarms.coming(c); val days = o.list("days")
        if (on(c, "tomorrow")) days.forEach { d -> val x = LocalDate.parse(d.getString("d")); val eve = ms(x.minusDays(1), 21); val its = l.filter { at(it.start).toLocalDate() == x }
            if (its.isNotEmpty() || d.optBoolean("t") && x.dayOfWeek < DayOfWeek.SATURDAY) out += Due(eve, eve + 2 * HOUR) { tomorrow(it, its, d.optString("n")) } }
        if (on(c, "exams")) { val ex = l.filter { it.exam }; ex.forEachIndexed { i, x -> val d = at(x.start).toLocalDate()
            val first = i == 0 || at(ex[i - 1].start).toLocalDate() < d.minusDays(3)   // in an exam week only the first one is counted down to
            if (first) out += ms(d.minusDays(3), 18).let { t -> Due(t, t + 4 * HOUR) { exam(it, x, "In 3 days: ${x.title}", big(long(d)) + ", " + hour(x.start)) } }
            out += ms(d.minusDays(1), 18).let { t -> Due(t, t + 4 * HOUR) { exam(it, x, "Tomorrow: ${x.title}", listOf(hour(x.start), room(x.where)).filter { s -> s.isNotBlank() }.joinToString(", ")) } }
            out += maxOf(x.start - 2 * HOUR, ms(d, 7)).let { t -> Due(t, x.start) { exam(it, x, "Today: ${x.title}", listOf(hour(x.start), room(x.where)).filter { s -> s.isNotBlank() }.joinToString(", "), true) } } } }
        kept(c).getLong("at", 0).let { t -> if (kept(c).contains("wait")) out += Due(t, t + 12 * HOUR) { release(it) } }
        return out
    }

    private fun tomorrow(c: Context, l: List<Coming>, note: String) {
        if (l.isEmpty()) return post(c, "tomorrow", 21, "Nothing tomorrow", if (note.isNotEmpty()) "$note. Sleep in." else "No classes. Sleep in.", open = "timetable")
        val end = l.maxOf { it.end }; val first = l.first()
        post(c, "tomorrow", 21, "Tomorrow starts at ${hour(first.start)}", listOf(code(first), room(first.where)).filter { it.isNotBlank() }.joinToString(", ") + ". " + (if (l.size == 1) "Only that one, done by " else "${l.size} in all, done by ") + hour(end) + ".",
            l.map { "${hour(it.start)}  ${code(it)}" + (if (it.where.isBlank()) "" else ", ${room(it.where)}") }, open = "timetable")
    }
    private fun exam(c: Context, x: Coming, title: String, text: String, count: Boolean = false) = post(c, "exams", ("exam" + x.id + x.start).hashCode(), title, text, open = "exams", x = x, count = if (count) x.start else 0)

    /* ---- what changed ---- */
    private class Change(val title: String, val text: String, val start: Long, val x: Coming)
    /** The plan as it was against the plan as it is: only days both know, only classes still to come, and only for the same person. */
    fun compare(c: Context, old: JSONObject, new: JSONObject) {
        if (!on(c, "changes") || old.optString("me") != new.optString("me") || old.optString("el") != new.optString("el") || new.optString("me").isEmpty()) return
        val now = System.currentTimeMillis(); val was = old.list("days").map { it.getString("d") }; val know = was.toSet() intersect new.list("days").map { it.getString("d") }.toSet(); if (know.isEmpty()) return
        val notes = new.list("days").associate { it.getString("d") to it.optString("n") }
        fun of(o: JSONObject) = Alarms.of(o).filter { it.start > now && at(it.start).toLocalDate().toString() in know }
        val a = of(old).toMutableList(); val b = of(new).toMutableList(); val said = ArrayList<Pair<String, Change>>()   // the key puts the same change in several weeks together
        fun d(x: Coming) = at(x.start).toLocalDate()
                fun whenOf(x: Coming) = big(day(d(x), now)) + ", " + hour(x.start)
        fun inRoom(x: Coming) = if (x.where.isBlank()) "" else ", ${room(x.where)}"
        fun slot(x: Coming) = "${d(x).dayOfWeek}${hour(x.start)}"
        fun match(same: (Coming, Coming) -> Boolean, tell: (Coming, Coming) -> Unit) { a.toList().forEach { x -> b.firstOrNull { same(x, it) }?.let { y -> a.remove(x); b.remove(y); tell(x, y) } } }
        match({ x, y -> x.id == y.id && x.start == y.start && room(x.where) == room(y.where) }) { _, _ -> }
        match({ x, y -> x.id == y.id && x.start == y.start }) { x, y -> said += "r${x.id}${slot(x)}${y.where}" to Change(if (y.where.isBlank()) "${code(y)}: no room yet" else "${code(y)} is in ${room(y.where)}", whenOf(y) + (if (x.where.isBlank()) "." else ". It was in ${room(x.where)}."), y.start, y) }
        val before = of(old).groupBy { d(it) }; val after = of(new).groupBy { d(it) }
        before.forEach { (x, l) -> if (l.size > 1 && x !in after) { a.removeAll(l); val n = notes[x.toString()].orEmpty(); said += "d$x" to Change("No classes ${if (at(now).toLocalDate().plusDays(1) >= x) day(x, now) else "on " + long(x)}", if (n.isEmpty()) "All ${l.size} are off your timetable." else "$n.", l.first().start, l.first()) } }
        match({ x, y -> x.id == y.id && d(x) == d(y) }) { x, y -> said += "t${x.id}${slot(x)}${slot(y)}" to Change("${code(y)} is at ${hour(y.start)}", big(day(d(y), now)) + inRoom(y) + ". It was at ${hour(x.start)}.", y.start, y) }
        match({ x, y -> x.id == y.id && kotlin.math.abs(d(x).toEpochDay() - d(y).toEpochDay()) < 7 }) { x, y -> said += "m${x.id}${slot(x)}${slot(y)}" to Change("${code(y)} moved to ${long(d(y))}", hour(y.start) + inRoom(y) + ". It was ${day(d(x), now)}, ${hour(x.start)}.", minOf(x.start, y.start), y) }
        a.forEach { x -> said += "x${x.id}${slot(x)}" to Change("${code(x)} is cancelled", whenOf(x) + inRoom(x) + ".", x.start, x.copy(map = "")) }
        b.forEach { y -> said += "n${y.id}${slot(y)}${y.where}" to Change("New: ${code(y)}", whenOf(y) + inRoom(y) + ".", y.start, y) }
        if (said.isEmpty()) return
        val l = said.groupBy({ it.first }, { it.second }).values.map { g -> val f = g.minBy { it.start }; if (g.size == 1) f else Change(f.title, f.text + " Same the week after.", f.start, f.x) }.sortedBy { it.start }
        val held = JSONArray(kept(c).getString("wait", null) ?: "[]"); l.forEach { held.put(JSONObject().put("title", it.title).put("text", it.text).put("s", it.start).put("x", it.x.json())) }
        kept(c).edit().putString("wait", held.toString()).putLong("at", at(now).let { z -> if (z.hour >= 23) ms(z.toLocalDate().plusDays(1), 7) else if (z.hour < 7) ms(z.toLocalDate(), 7) else now }).commit()
        if (at(now).hour in 7..22) release(c)
    }
    /** Says the changes that were found; the ones found at night wait for the morning. More than four become one. */
    private fun release(c: Context) {
        val l = JSONArray(kept(c).getString("wait", null) ?: "[]").let { a -> (0 until a.length()).map { a.getJSONObject(it) } }.filter { it.getLong("s") > System.currentTimeMillis() }; kept(c).edit().remove("wait").commit()
        if (l.size > 4) return post(c, "changes", 40, "Your timetable changed", "${l.size} changes. Tap to see your days.", l.map { it.getString("title") }, open = "timetable")
        l.forEach { val x = Alarms.one(it.getJSONObject("x")); post(c, "changes", ("change" + it.getString("title") + x.start).hashCode(), it.getString("title"), it.getString("text"), open = "timetable", x = x) }
    }

    /** The room without its floor. */
    fun room(s: String) = s.replace(Regex(" \\([^)]*\\)"), "").trim()
    /** "CS100 Lab", "MA103 Tutorial", or the title of anything without a code. */
    fun code(x: Coming) = Regex("^([A-Z]{2,3}\\d{3}[A-Z]?)(?:-(LAB|TUT))?").find(x.id)?.let { it.groupValues[1] + when (it.groupValues[2]) { "LAB" -> " Lab"; "TUT" -> " Tutorial"; else -> "" } } ?: x.title
    /** A class is over and the phone saw you there. Quiet, and only the latest one stays. */
    fun thanks(c: Context, x: Coming) = c.getSystemService(NotificationManager::class.java).notify(6, build(c, "attend", "Thanks for attending", "${code(x)}, ${hour(x.start)} to ${hour(x.end)}", "attendance", x.copy(map = "")).setTimeoutAfter(3 * HOUR).build())

    /** The phone couldn't tell: it asks once, quietly, and leaves the class unmarked if nobody answers. */
    fun ask(c: Context, x: Coming) {
        val id = ("ask" + x.key).hashCode(); fun to(yes: Boolean) = PendingIntent.getBroadcast(c, id + (if (yes) 1 else 2), Intent(c, Bell::class.java).setAction(Bell.ANSWER).putExtra("k", x.key).putExtra("yes", yes), PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
        fun button(s: String, yes: Boolean) = Notification.Action.Builder(Icon.createWithResource(c, R.drawable.mark), s, to(yes)).build()
        c.getSystemService(NotificationManager::class.java).notify(id, build(c, "attend", "Were you in ${code(x)}?", "${hour(x.start)} to ${hour(x.end)}" + (if (x.where.isBlank()) "" else ", ${room(x.where)}"), "attendance", x.copy(map = "")).addAction(button("Yes", true)).addAction(button("No", false)).setTimeoutAfter(12 * HOUR).build())
    }
    fun answered(c: Context, key: String, yes: Boolean) {
        val x = Alarms.coming(c).firstOrNull { it.key == key } ?: return; Attend.answer(c, x, yes); c.getSystemService(NotificationManager::class.java).cancel(("ask" + key).hashCode()); if (yes) thanks(c, x); MainActivity.tell()
    }

    /* ---- how they look ---- */
    private val CHANNEL = mapOf("classes" to Triple("Class reminders", "A few minutes before each class", NotificationManager.IMPORTANCE_HIGH), "changes" to Triple("Changes", "A class moved, cancelled or added", NotificationManager.IMPORTANCE_HIGH),
        "tomorrow" to Triple("Tomorrow", "Your next day, at 9 in the evening", NotificationManager.IMPORTANCE_DEFAULT), "exams" to Triple("Exams", "Three days, one day and two hours before", NotificationManager.IMPORTANCE_HIGH),
        "attend" to Triple("Attendance checks", "While the phone looks whether you are in class, and when it saw you there", NotificationManager.IMPORTANCE_LOW))
    fun build(c: Context, channel: String, title: String, text: String, open: String, x: Coming?): Notification.Builder {
        val (n, d, i) = CHANNEL.getValue(channel); c.getSystemService(NotificationManager::class.java).createNotificationChannel(NotificationChannel(channel, n, i).apply { description = d })
        val b = Notification.Builder(c, channel).setSmallIcon(R.drawable.mark).setColor(0xFF1F62B8.toInt()).setContentTitle(title).setContentText(text).setStyle(Notification.BigTextStyle().bigText(text)).setVisibility(Notification.VISIBILITY_PUBLIC).setAutoCancel(true).setContentIntent(tap(c, open))
        val pic = x?.let { place(c, it) }; b.setLargeIcon(if (pic != null) thumb(pic) else icon(c, if (channel == "exams") "exams" else if (channel == "attend") "attendance" else "timetable"))
        if (pic != null && channel != "attend") b.setStyle(Notification.BigPictureStyle().bigPicture(pic).bigLargeIcon(null as Bitmap?).setSummaryText(text))
        if (x != null && x.map.isNotEmpty()) b.addAction(Notification.Action.Builder(Icon.createWithResource(c, R.drawable.mark), "Show on map", tap(c, "map/${x.map}")).build())
        return b
    }
    private fun tap(c: Context, open: String) = PendingIntent.getActivity(c, open.hashCode(), Intent(c, MainActivity::class.java).setAction("open $open").putExtra("open", open), PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
    private fun post(c: Context, channel: String, id: Int, title: String, text: String, lines: List<String> = emptyList(), open: String, x: Coming? = null, count: Long = 0) {
        val b = build(c, channel, title, text, open, x); if (lines.isNotEmpty()) b.setStyle(Notification.InboxStyle().also { s -> lines.take(7).forEach { s.addLine(it) }; if (lines.size > 7) s.setSummaryText("and ${lines.size - 7} more") })
        if (count > 0) b.countTo(count).setTimeoutAfter((count + 30 * MIN - System.currentTimeMillis()).coerceAtLeast(MIN))
        c.getSystemService(NotificationManager::class.java).notify(id, b.build())
    }
    fun Notification.Builder.countTo(t: Long): Notification.Builder = setWhen(t).setShowWhen(true).setUsesChronometer(true).setChronometerCountDown(true)

    /* Our own pictures of the buildings classes are held in, by day and once it is dark. */
    private val DAY = mapOf("lhc" to R.drawable.at_day_lhc, "lhc1" to R.drawable.at_day_lhc1, "cse" to R.drawable.at_day_cse, "ee" to R.drawable.at_day_ee, "me" to R.drawable.at_day_me, "chem" to R.drawable.at_day_chem, "sab" to R.drawable.at_day_sab, "aud" to R.drawable.at_day_aud, "senate" to R.drawable.at_day_senate, "tink" to R.drawable.at_day_tink)
    private val EVE = mapOf("lhc" to R.drawable.at_eve_lhc, "lhc1" to R.drawable.at_eve_lhc1, "cse" to R.drawable.at_eve_cse, "ee" to R.drawable.at_eve_ee, "me" to R.drawable.at_eve_me, "chem" to R.drawable.at_eve_chem, "sab" to R.drawable.at_eve_sab, "aud" to R.drawable.at_eve_aud, "senate" to R.drawable.at_eve_senate, "tink" to R.drawable.at_eve_tink)
    fun place(c: Context, x: Coming): Bitmap? = (if (at(x.start).hour in 7..17) DAY else EVE)[x.view]?.let { BitmapFactory.decodeResource(c.resources, it) }
    /** The middle of a picture, square, with the corners of our blocks. */
    private fun thumb(p: Bitmap): Bitmap {
        val s = 216; val u = 12f; val f = s.toFloat(); val out = Bitmap.createBitmap(s, s, Bitmap.Config.ARGB_8888); val k = Canvas(out); val side = minOf(p.width, p.height) * 5 / 6
        val cut = android.graphics.Path().apply { listOf(floatArrayOf(2 * u, 0f, f - 2 * u, f), floatArrayOf(u, u, f - u, f - u), floatArrayOf(0f, 2 * u, f, f - 2 * u)).forEach { addRect(it[0], it[1], it[2], it[3], android.graphics.Path.Direction.CW) } }
        k.clipPath(cut); val l = (p.width - side) / 2; val t = (p.height - side) / 2; k.drawBitmap(p, android.graphics.Rect(l, t, l + side, t + side), android.graphics.RectF(0f, 0f, f, f), Paint(Paint.FILTER_BITMAP_FLAG)); return out
    }
    /** One of the app's own icons, for what has no building. */
    private fun icon(c: Context, id: String): Bitmap { val u = 16; val out = Bitmap.createBitmap(12 * u, 12 * u, Bitmap.Config.ARGB_8888); val k = Canvas(out); val p = Paint(); PixelIcons(c)[id].forEach { (x, y, col) -> p.color = col.toArgb(); k.drawRect((x * u).toFloat(), (y * u).toFloat(), ((x + 1) * u).toFloat(), ((y + 1) * u).toFloat(), p) }; return out }
}
