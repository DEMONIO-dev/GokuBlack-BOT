import { toPTT } from '../lib/converter.js'

let handler = async (m, {conn, usedPrefix, command}) => {
    let q = m.quoted ? m.quoted : m
    let mime = (m.quoted ? m.quoted : m.msg).mimetype || ''
    
    // التحقق من أن الملف فيديو أو صوت
    if (!/video|audio/.test(mime)) throw `🥊 *يا ${name}، قم بالرد على الفيديو أو الملف الصوتي لتحويله إلى بصمة صوتية!*`

    // إظهار حالة "يسجل مقطعاً صوتياً"
    await conn.sendPresenceUpdate('recording', m.chat)
    
    try {
        let media = await q.download?.()
        if (!media) throw `❌ *فشل تحميل الميديا يا بطل.*`

        // تحويل الميديا إلى بصمة (PTT)
        let audio = await toPTT(media, 'mp4')
        if (!audio.data) throw `❌ *حدث خطأ أثناء المعالجة.*`

        // إرسال البصمة الصوتية
        // المعامل 'true' في sendFile هو ما يجعلها تظهر كبصمة
        await conn.sendFile(m.chat, audio.data, 'voice.opus', '', m, true, { 
            mimetype: 'audio/mp4' 
        })
        
        m.react('🎤')

    } catch (e) {
        console.log(e)
        m.reply(`❌ *عذراً يا حب، فشل GOKU BLACK في تحويل هذا المقطع.*`)
    }
}

handler.help = ['tovn (reply)']
handler.tags = ['audio']
handler.command = /^(tovn|vn|ptt|بصمة|فويس)$/i

export default handler
