import uploadImage from '../lib/uploadImage.js'

let handler = async (m, {conn, text, usedPrefix, command}) => {
    let q = m.quoted ? m.quoted : m
    let mime = (q.msg || q).mimetype || ''
    
    // التحقق من أن المرفق عبارة عن صورة
    if (!/image/.test(mime)) throw `*⚠️ تنبيه:* يرجى الرد على صورة أو إرسال صورة مع الأمر لتحويلها إلى PDF.\n\n*مثال:* \n*${usedPrefix + command}* اسم_الملف`

    try {
        // إظهار رد فعل المعالجة
        await m.react('⏳')

        let img = await q.download?.()
        let url = await uploadImage(img)
        
        // تحديد اسم الملف (إما النص المكتوب أو اسم المستخدم)
        let docname = text ? text : (m.pushName || 'document')
        
        // رابط API التحويل
        let pdfUrl = `http://api.lolhuman.xyz/api/convert/imgtopdf?apikey=${lolkeysapi}&img=${url}`

        // إرسال الملف كـ مستند PDF
        await conn.sendFile(m.chat, pdfUrl, docname + '.pdf', '', m, false, {
            asDocument: true
        })

        await m.react('✅')

    } catch (e) {
        console.error(e)
        await m.react('❌')
        m.reply('*❌ خطأ:* حدثت مشكلة أثناء تحويل الصورة، تأكد من أن مفتاح API الخاص بك يعمل.')
    }
}

handler.help = ['topdf <صورة>']
handler.tags = ['tools']
// إضافة "بي_دي_اف" كأمر عربي
handler.command = /^topdf|بي_دي_اف$/i

export default handler
