import { webp2mp4 } from '../lib/webp2mp4.js'
import { ffmpeg } from '../lib/converter.js'

let handler = async (m, {conn, usedPrefix, command}) => {
    // التحقق من وجود ملصق أو ملف صوتي
    if (!m.quoted) throw `🥊 *يا ${name}، قم بالرد على ملصق متحرك أو ملف صوتي لتحويله إلى فيديو!*\n\n*مثال:* ${usedPrefix + command}`
    
    let mime = m.quoted.mimetype || ''
    if (!/webp|audio/.test(mime)) throw `❌ *عذراً، هذا الأمر يدعم فقط الملصقات المتحركة والملفات الصوتية.*`
    
    m.reply(`⏳ *GOKU BLACK يقوم بالتحويل الآن... انتظر قليلاً*`)

    try {
        let media = await m.quoted.download()
        let out = Buffer.alloc(0)

        if (/webp/.test(mime)) {
            // تحويل الملصق المتحرك إلى MP4
            out = await webp2mp4(media)
        } else if (/audio/.test(mime)) {
            // تحويل الصوت إلى فيديو بسيط (MP4)
            out = await ffmpeg(media, [
                '-filter_complex', 'color', 
                '-pix_fmt', 'yuv420p', 
                '-crf', '51', 
                '-c:a', 'copy', 
                '-shortest'
            ], 'mp3', 'mp4')
        }

        // إرسال الفيديو الناتج
        await conn.sendFile(m.chat, out, 'output.mp4', '✨ *تم التحويل بنجاح بواسطة GOKU BLACK BOT MD*', m, 0, { thumbnail: out })
        m.react('🎥')

    } catch (e) {
        console.log(e)
        m.reply(`❌ *حدث خطأ أثناء التحويل. تأكد أن الملف صالح يا حب.*`)
    }
}

handler.help = ['tovideo']
handler.tags = ['sticker', 'tools']
handler.command = ['tovideo', 'لفيديو', 'تحويل_فيديو']

export default handler
