import fetch from 'node-fetch'
import uploader from '../lib/uploadImage.js'

var handler = async (m, {conn, text, command, usedPrefix}) => {
    let q = m.quoted ? m.quoted : m
    let mime = (q.msg || q).mimetype || q.mediaType || ''

    // التحقق مما إذا كان الملف المرفق صورة وليس ملصقاً
    if (/image/g.test(mime) && !/webp/g.test(mime)) {
        // التحقق من وجود نص (سؤال) مع الصورة
        if (!text) throw `*⚠️ تنبيه:* يرجى كتابة سؤال أو وصف مع الصورة.\n\n*مثال:* قم بالرد على صورة واكتب:\n*${usedPrefix + command}* ماذا يوجد في هذه الصورة؟`

        let buffer = await q.download()
        
        // إظهار رد فعل الانتظار
        await m.react('🔍')
        await m.reply('*⌛ جاري تحليل الصورة، يرجى الانتظار...*')

        try {
            // رفع الصورة للحصول على رابط مباشر
            let media = await uploader(buffer)
            
            // طلب التحليل من الـ API
            let response = await fetch(`https://aemt.me/bardimg?url=${media}&text=${encodeURIComponent(text)}`)
            let json = await response.json()

            if (!json.result) throw 'خطأ في معالجة البيانات'

            // إرسال النتيجة النهائية
            await conn.sendMessage(m.chat, { text: json.result }, { quoted: m })
            await m.react('✅')

        } catch (e) {
            console.error(e)
            await m.react('❌')
            await m.reply('❌ *خطأ:* عذراً، فشل تحليل هذه الصورة. تأكد من أن الرابط يعمل أو حاول مرة أخرى لاحقاً.')
        }

    } else {
        // إذا لم يقم المستخدم بالرد على صورة
        throw `*⚠️ تنبيه:* يجب عليك الرد على *صورة* مع كتابة نص.\n\n*مثال:* \n*${usedPrefix + command}* تعرف على هذا المكان`
    }
}

handler.help = ['geminiimg <وصف>']
handler.tags = ['ai']
// إضافة "تحليل_صورة" و "جيميني_صورة" كأوامر عربية
handler.command = /^(bardimg|bardimage|geminiimg|geminiimage|geminimg|geminimage|تحليل_صورة|جيميني_صورة)$/i

handler.limit = true

export default handler
