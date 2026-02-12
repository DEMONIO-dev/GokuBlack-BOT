import fetch from 'node-fetch'

let handler = async (m, {conn, args, usedPrefix, command}) => {
    let name = await conn.getName(m.sender)
    
    // التحقق من الرابط
    if (!args[0]) throw `🥊 *يا ${name}، يرجى إدخال رابط ميديا فاير (MediaFire) الصالح!*`

    const url = args[0]
    if (!/^https?:\/\/(www\.)?mediafire\.com/i.test(url)) {
        throw `❌ *عذراً يا ${name}، الرابط غير صالح. تأكد أنه رابط ملف من موقع MediaFire.*`
    }

    // تفاعل البدء
    await m.react('📥')

    try {
        const api = `https://api.delirius.store/download/mediafire?url=${encodeURIComponent(url)}`
        const res = await fetch(api)
        if (!res.ok) throw new Error('فشل الاتصال بالخادم.')

        const json = await res.json()
        const data = json?.data || json?.result || json

        // استخراج البيانات
        const fileUrl = data?.url || data?.link || data?.download || data?.dl || data?.download_url
        const fileTitle = data?.title || data?.filename || data?.name || 'ملف_غير_معروف'
        const fileSize = data?.size || data?.filesize || 'غير معروف'
        const fileMime = data?.mime || data?.mimetype || 'application/octet-stream'

        if (!fileUrl) throw new Error('تعذر العثور على رابط التحميل.')

        let caption = `
🥊 *GOKU BLACK - MEDIAFIRE DL*
━━━━━━━━━━━━━━━━━━━━━━
✨ *الاسم:* ${fileTitle}
💪 *الحجم:* ${fileSize}
🚀 *النوع:* ${fileMime}
━━━━━━━━━━━━━━━━━━━━━━
*جاري إرسال الملف...*`.trim()

        // إرسال الملف كمستند
        await conn.sendFile(m.chat, fileUrl, fileTitle, caption, m, null, { mimetype: fileMime, asDocument: true })

        await m.react('✅')
    } catch (e) {
        console.error(e)
        m.reply(`❌ *عذراً يا ${name}، حدث خطأ أثناء تحميل الملف. قد يكون الملف كبيراً جداً أو الرابط معطلاً.*`)
        await m.react('❌')
    }
}

handler.help = ['mediafire']
handler.tags = ['downloader']
handler.command = /^(mediafire|ميديافاير|تحميل_ميديا)$/i
handler.register = true
handler.limit = true

export default handler
