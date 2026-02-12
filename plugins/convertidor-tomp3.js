import { toAudio } from '../lib/converter.js'

let handler = async (m, {conn, usedPrefix, command}) => {
    let q = m.quoted ? m.quoted : m
    let mime = (m.quoted ? m.quoted : m.msg).mimetype || ''
    
    // التحقق من أن الملف فيديو أو صوت (لتحويل الصيغ)
    if (!/video|audio/.test(mime)) throw `🥊 *يا ${name}، قم بالرد على الفيديو الذي تريد تحويله إلى صوت (MP3)!*`

    // إظهار حالة "يسجل مقطعاً صوتياً" لإعطاء طابع تفاعلي
    await conn.sendPresenceUpdate('recording', m.chat)
    
    try {
        let media = await q.download?.()
        if (!media) throw `❌ *فشل تحميل الملف يا بطل، حاول مجدداً.*`

        // تحويل الميديا إلى MP3
        let audio = await toAudio(media, 'mp4')
        if (!audio.data) throw `❌ *حدث خطأ أثناء معالجة الصوت.*`

        // إرسال الملف الصوتي النهائي
        await conn.sendFile(m.chat, audio.data, 'audio.mp3', '', m, null, {
            mimetype: 'audio/mp4',
            asDocument: false // إذا كنت تريده كملف وثيقة غيره إلى true
        })
        
        m.react('🎧')

    } catch (e) {
        console.log(e)
        m.reply(`❌ *خطأ: لم يتمكن GOKU BLACK من تحويل هذا الملف.*`)
    }
}

handler.help = ['tomp3 (reply)']
handler.tags = ['audio', 'tools']
handler.command = /^(tomp3|toaudio|صوت|تحويل_صوت)$/i

export default handler
