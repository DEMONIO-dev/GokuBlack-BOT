const handler = async (m, {conn}) => {
    // تحديد المستخدم المستهدف (منشن، رد، أو صاحب الرسالة)
    const who = m.quoted ? m.quoted.sender : m.mentionedJid && m.mentionedJid[0] ? m.mentionedJid[0] : m.fromMe ? conn.user.jid : m.sender
    
    // رسالة انتظار بسيطة
    await m.reply('🌑 *جاري استخراج البطاقة... انتبه من قوتك!* 🥊')

    try {
        const avatar = await conn.profilePictureUrl(who, 'image').catch((_) => 'https://telegra.ph/file/24fa902ead26340f3df2c.png')
        
        const hornyUrl = global.API('https://some-random-api.com', '/canvas/horny', { avatar })

        conn.sendFile(
            m.chat,
            hornyUrl,
            'hornycard.png',
            '🥵🔥 *أوه! يبدو أنك في حالة هيجان شديدة*\n> 𝐃𝐄𝐌𝐎𝐍𝐈𝐎 🌑 𝐆𝐎𝐊𝐔 𝐁𝐋𝐀𝐂𝐊',
            m
        )
    } catch (e) {
        m.reply('❌ *فشل استخراج البطاقة، تأكد من وجود صورة بروفيل.*')
    }
}

handler.help = ['hornycard']
handler.tags = ['maker']
// أوامر التشغيل بالعربية: بطاقة، هيجان، horny
handler.command = /^(horny(card|license)|بطاقة|هيجان)$/i

export default handler
