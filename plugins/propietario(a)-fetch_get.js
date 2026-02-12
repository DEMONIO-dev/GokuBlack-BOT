import fetch from 'node-fetch'
import { format } from 'util'

let handler = async (m, { conn, text, usedPrefix, command }) => {
    // منع البوت من الرد على نفسه
    if (m.fromMe) return
    
    // التحقق من وجود رابط صحيح
    if (!text || !/^https?:\/\//.test(text)) throw `*⚠️ يرجى إدخال رابط صحيح يبدأ بـ http أو https.*\n\n*مثال:*\n${usedPrefix + command} https://api.github.com`
    
    // التفاعل برمز تعبيري للبدء
    m.react('🌐')
    
    try {
        let url = text
        let res = await fetch(url)
        
        // التحقق من حجم الملف (الحد الأقصى 100 ميجابايت لتجنب تعليق السيرفر)
        let contentLength = res.headers.get('content-length')
        if (contentLength > 100 * 1024 * 1024) {
            throw `*❌ الملف كبير جداً!* (الحجم: ${contentLength} بايت)`
        }

        // إذا كان الرابط لا يحتوي على نص أو JSON، قم بإرساله كملف
        if (!/text|json/.test(res.headers.get('content-type'))) {
            return conn.sendFile(m.chat, url, 'file', `*📄 تم جلب الملف من الرابط:* \n${url}`, m)
        }

        // معالجة النصوص والـ JSON
        let txt = await res.buffer()
        try {
            txt = format(JSON.parse(txt + ''))
        } catch (e) {
            txt = txt + ''
        } finally {
            // إرسال النتيجة مع تحديد حد أقصى للحروف لضمان استقرار الواتساب
            m.reply(txt.slice(0, 65536) + '')
        }
    } catch (e) {
        console.error(e)
        m.reply(`*❌ فشل جلب البيانات من الرابط. تأكد من أن الرابط يعمل بشكل صحيح.*`)
    }
}

handler.help = ['fetch <url>']
handler.tags = ['owner']
// تعريب الأوامر
handler.command = /^(fetch|get|جلب|احضر)$/i
handler.owner = true // متاح لك فقط يا DEMONIO

export default handler
