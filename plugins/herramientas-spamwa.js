let handler = async (m, {conn, text, usedPrefix, command}) => {
    // التحقق من الوقت المتبقي لاستخدام الأمر مرة أخرى (كل ساعتين)
    let time = global.db.data.users[m.sender].lastrob + 7200000
    if (new Date() - global.db.data.users[m.sender].lastrob < 7200000)
        throw `*⏱️ يرجى الانتظار:* ${msToTime(time - new Date())}\nلا تستخدم هذا الأمر بكثرة لتجنب الحظر.`

    let [nomor, pesan, jumlah] = text.split('|')

    // التحقق من إدخال البيانات المطلوبة
    if (!nomor || !pesan)
        throw `*⚠️ طريقة الاستخدام خاطئة!*\n\n*الطلب:* ${usedPrefix + command} الرقم|الرسالة|العدد\n\n*مثال:* \n*${usedPrefix + command}* 9665xxxxxxxx|أهلاً|5`

    if (jumlah && isNaN(jumlah))
        throw `*⚠️ تنبيه:* يجب أن يكون خانة (العدد) عبارة عن رقم فقط.`

    // معالجة الرقم وإزالة الرموز الإضافية
    let fixedNumber = nomor.replace(/[-+<>@]/g, '').replace(/ +/g, '').trim()
    if (!fixedNumber.endsWith('@s.whatsapp.net')) fixedNumber += '@s.whatsapp.net'

    // تحديد الحد الأقصى للرسائل (10 رسائل لمنع تعليق البوت)
    let fixedJumlah = jumlah ? Math.min(parseInt(jumlah), 10) : 5

    await m.reply(`*🚀 جاري بدء العملية...*\nسيتم إرسال الرسالة *${fixedJumlah}* مرات إلى الرقم *${nomor}*.\n\n> *يرجى العلم أن هناك تأخير 10 ثوانٍ بين كل رسالة للحماية.*`)

    // حلقة إرسال الرسائل مع تأخير زمني (Delay)
    for (let i = 0; i < fixedJumlah; i++) {
        await delay(10000) // تأخير 10 ثوانٍ
        await conn.reply(fixedNumber, pesan.trim(), null)
    }

    // تحديث وقت آخر استخدام
    global.db.data.users[m.sender].lastrob = new Date() * 1
    await m.reply('*✅ تمت العملية بنجاح.*')
}

handler.help = ['spamwa <رقم>|<رسالة>|<عدد>']
handler.tags = ['tools']
// إضافة "سبام" كأمر عربي
handler.command = /^spam(wa)?|سبام$/i
handler.group = false
handler.premium = false
handler.register = true
handler.level = 16
handler.limit = 60

export default handler

// دالة التأخير الزمني
const delay = (time) => new Promise((res) => setTimeout(res, time))

// دالة تحويل الوقت إلى صيغة مقروءة بالعربية
function msToTime(duration) {
    let seconds = Math.floor((duration / 1000) % 60),
        minutes = Math.floor((duration / (1000 * 60)) % 60),
        hours = Math.floor((duration / (1000 * 60 * 60)) % 24)

    return `${hours} ساعة و ${minutes} دقيقة`
}
