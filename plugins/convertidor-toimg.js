import { webp2png } from '../lib/webp2mp4.js'

let handler = async (m, {conn, usedPrefix, command}) => {
    // التحقق من وجود ملصق
    const q = m.quoted || m
    const mime = q.mediaType || ''
    
    if (!/sticker/.test(mime)) {
        throw `🥊 *يا ${name}، قم بالرد على الملصق الذي تريد تحويله إلى صورة باستخدام الأمر:* \n*${usedPrefix + command}*`
    }

    // إشعار المستخدم بالبدء
    m.reply(`⏳ *جارٍ تحويل الملصق إلى صورة... انتظر قليلاً*`)

    try {
        const media = await q.download()
        let out = (await webp2png(media).catch((_) => null)) || Buffer.alloc(0)
        
        if (!out || out.length === 0) {
            throw '❌ فشل التحويل.'
        }

        // إرسال الصورة الناتجة
        await conn.sendFile(m.chat, out, 'output.png', '✨ *تم التحويل بواسطة GOKU BLACK BOT MD*', m)
        m.react('🖼️')

    } catch (e) {
        console.log(e)
        m.reply(`❌ *حدث خطأ غير متوقع! تأكد أن الملصق ليس متحركاً (GIF) لأن هذا الأمر للصور الثابتة فقط.*`)
    }
}

handler.help = ['toimg (reply)']
handler.tags = ['sticker']
handler.command = ['toimg', 'img', 'jpg', 'تحويل_صورة'] 

export default handler
