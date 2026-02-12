<import uploadImage from '../lib/uploadImage.js'
import { sticker } from '../lib/sticker.js'

let handler = async (m, { conn, usedPrefix, command }) => {
    try {
        // إعدادات الحقوق الافتراضية
        let packname = 'GOKU BLACK BOT MD'
        let author = 'DEMONIO-dev'

        let q = m.quoted ? m.quoted : m
        let mime = (q.msg || q).mimetype || ''
        
        // التحقق من وجود صورة
        if (!mime) throw `*⚠️ يرجى الرد على صورة لتحويلها لملصق تربيت (Pet Pat)*\n\n*استخدم:* ${usedPrefix + command}`
        
        let media = await q.download()
        let isImg = /image\/(png|jpe?g|gif)/.test(mime)

        if (isImg) {
            // رفع الصورة للحصول على رابط
            let link = await uploadImage(media)
            
            // استدعاء الـ API لصنع التأثير
            let apiUrl = `https://api.erdwpe.com/api/maker/pet?url=${link}`
            let stiker = await sticker(null, apiUrl, packname, author)
            
            // إرسال الملصق مع واجهة حقوقك الاحترافية
            await conn.sendFile(m.chat, stiker, 'pet.webp', '', m, false, {
                contextInfo: {
                    externalAdReply: {
                        showAdAttribution: false,
                        title: 'GOKU BLACK BOT MD',
                        body: 'بواسطة: DEMONIO-dev | Pet Pat Maker 🐾',
                        mediaType: 1,
                        sourceUrl: 'https://github.com/DEMONIO-dev',
                        thumbnailUrl: 'https://telegra.ph/file/aea15921a50814cf331ae.jpg'
                    }
                }
            })
        } else {
            await m.reply('*❌ عذراً، يجب أن يكون الملف صورة ثابتة فقط!*')
        }
    } catch (e) {
        console.error(e)
        return await m.reply(`*❌ حدث خطأ:* ${e}`)
    }
}

// الأوامر بالعربية والإنجليزية
handler.help = ['pet']
handler.tags = ['maker']
handler.command = /^(pet|تربيت_صورة|حيوان_أليف)$/i

export default handler
