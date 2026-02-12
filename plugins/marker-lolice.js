const handler = async (m, {conn}) => {
    // تحديد الشخص المطلوب (سواء بالرد أو المنشن)
    const who = m.quoted ? m.quoted.sender : m.mentionedJid && m.mentionedJid[0] ? m.mentionedJid[0] : m.fromMe ? conn.user.jid : m.sender
    
    // إشعار فوري ببدء "الاعتقال"
    await m.reply('🚨 *جـاري اسـتـدعاء وحـدات الـقـبـض الـسـريـع...* 🚔')

    try {
        // جلب صورة البروفيل
        const avatar = await conn.profilePictureUrl(who, 'image').catch((_) => 'https://telegra.ph/file/24fa902ead26340f3df2c.png')
        
        // استدعاء رابط المعالجة
        const loliceUrl = global.API('https://some-random-api.com', '/canvas/lolice', { avatar })

        await conn.sendFile(
            m.chat,
            loliceUrl,
            'jail.png',
            '🚨 *اتـصـلـوا بـالـشـرطـة فـوراً!!* 😱\n*لـقـد تـم الـقـبـض عـلـى الـمـجـرم!!*\n\n> 𝐃𝐄𝐌𝐎𝐍𝐈𝐎 🌑 𝐆𝐎𝐊𝐔 𝐁𝐋𝐀𝐂𝐊',
            m
        )
    } catch (e) {
        console.log(e)
        m.reply('❌ *فشلت عملية الاعتقال، يبدو أن المجرم يختبئ (لا يملك صورة بروفيل).*')
    }
}

handler.help = ['lolice']
handler.tags = ['maker']
// أوامر التشغيل بالعربية: شرطة، سجن، lolice
handler.command = /^(lolice|شرطة|سجن)$/i

export default handler
