const handler = async (m, {conn, args}) => {
    // جلب النص المكتوب أو وضع نص افتراضي
    const text = args.join(' ')
    // تحديد الشخص المستهدف
    const who = m.quoted ? m.quoted.sender : m.mentionedJid && m.mentionedJid[0] ? m.mentionedJid[0] : m.fromMe ? conn.user.jid : m.sender
    
    // رسالة انتظار معبرة
    await m.reply('🌑 *جاري تحليل مستوى الغباء...*')

    try {
        const avatar = await conn.profilePictureUrl(who, 'image').catch((_) => 'https://telegra.ph/file/24fa902ead26340f3df2c.png')
        
        // استدعاء الـ API الخاص بالميم
        const stupidUrl = global.API('https://some-random-api.com', '/canvas/its-so-stupid', {
            avatar: avatar,
            dog: text || 'انا غبي' // النص الذي سيظهر داخل الميم
        })

        conn.sendFile(
            m.chat,
            stupidUrl,
            'stupid.png',
            `🤦‍♂️ *يا إلهي.. هذا غباء لا يحتمل!!*\n> 𝐃𝐄𝐌𝐎𝐍𝐈𝐎 🌑 𝐆𝐎𝐊𝐔 𝐁𝐋𝐀𝐂𝐊`,
            m
        )
    } catch (e) {
        console.log(e)
        m.reply('❌ *فشلت العملية، تأكد من أن المستخدم يضع صورة بروفيل.*')
    }
}

handler.help = ['stupid']
handler.tags = ['maker']
// أوامر التشغيل بالعربية: غبي، غباء، stupid
handler.command = /^(itssostupid|iss|stupid|غبي|غباء)$/i

export default handler
