const handler = async (m, {conn}) => {
    // تحديد الضحية (منشن، رد، أو صاحب الرسالة)
    const who = m.quoted ? m.quoted.sender : m.mentionedJid && m.mentionedJid[0] ? m.mentionedJid[0] : m.fromMe ? conn.user.jid : m.sender
    
    // رسالة انتظار ساخرة
    await m.reply('🌑 *جاري طباعة بطاقة "السيمب" المعتمدة...* 🖨️')

    try {
        const avatar = await conn.profilePictureUrl(who, 'image').catch((_) => 'https://telegra.ph/file/24fa902ead26340f3df2c.png')
        
        const simpUrl = global.API('https://some-random-api.com', '/canvas/simpcard', { avatar })

        conn.sendFile(
            m.chat,
            simpUrl,
            'simp.png',
            '😆 *يـا إلـهـي.. لـقـد كُـشـف أمـرك!!*\n*أنـت سـيـمـب رسـمـي الآن* 🏅\n\n> 𝐃𝐄𝐌𝐎𝐍𝐈𝐎 🌑 𝐆𝐎𝐊𝐔 𝐁𝐋𝐀𝐂𝐊',
            m
        )
    } catch (e) {
        console.log(e)
        m.reply('❌ *فشل استخراج البطاقة، يبدو أنه لا يملك صورة بروفيل.*')
    }
}

handler.help = ['simpcard']
handler.tags = ['maker']
// أوامر التشغيل بالعربية: سيمب، بطاقة_سيمب، simp
handler.command = /^(simpcard|سيمب|بطاقة_سيمب)$/i

export default handler
