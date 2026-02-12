import uploadImage from '../lib/uploadImage.js'
import { sticker } from '../lib/sticker.js'

let handler = async (m, { conn, text, usedPrefix, command }) => {
    // إعدادات الحقوق
    let packname = 'GOKU BLACK BOT MD'
    let author = 'DEMONIO-dev'

    // تقسيم النص المدخل بناءً على الفاصلة "|"
    let [atas, bawah] = text.split('|')
    let q = m.quoted ? m.quoted : m
    let mime = (q.msg || q).mimetype || ''

    // التحقق من وجود صورة
    if (!mime) throw `*⚠️ يرجى الرد على صورة وكتابة النص*\n\n*مثال:* ${usedPrefix + command} نص علوي | نص سفلي`
    if (!/image\/(jpe?g|png)/.test(mime)) throw '*❌ عذراً، يجب أن يكون الملف صورة من نوع JPG أو PNG*'

    m.reply('*⏳ جاري تصميم الميم الخاص بك...*')

    try {
        let img = await q.download()
        let url = await uploadImage(img)
        
        // استدعاء API صناعة الميم
        let meme = `https://api.memegen.link/images/custom/${encodeURIComponent(atas ? atas : '_')}/${encodeURIComponent(bawah ? bawah : '_')}.png?background=${url}`
        
        let stiker = await sticker(false, meme, packname, author)
        
        if (stiker) {
            await conn.sendFile(m.chat, stiker, 'meme.webp', '', m, false, {
                contextInfo: {
                    externalAdReply: {
                        showAdAttribution: false,
                        title: 'GOKU BLACK BOT MD',
                        body: 'صانع الميمز الاحترافي 🎭',
                        mediaType: 1,
                        sourceUrl: 'https://github.com/DEMONIO-dev',
                        thumbnailUrl: 'https://telegra.ph/file/aea15921a50814cf331ae.jpg'
                    }
                }
            })
        }
    } catch (e) {
        console.error(e)
        m.reply('*❌ حدث خطأ أثناء معالجة الصورة، جرب مرة أخرى.*')
    }
}

handler.help = ['smeme <نص علوي> | <نص سفلي>']
handler.tags = ['sticker']
handler.command = /^(ميم|smeme)$/i

handler.limit = true // يستهلك الماس (Limit)

export default handler
