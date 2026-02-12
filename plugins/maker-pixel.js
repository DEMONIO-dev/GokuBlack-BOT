let handler = async (m, {conn, usedPrefix, text}) => {
    // تحديد الشخص المستهدف (من الكود الأصلي تم تثبيته على m.sender لكن جعلته يدعم المنشن أيضاً)
    let who = m.quoted ? m.quoted.sender : m.mentionedJid && m.mentionedJid[0] ? m.mentionedJid[0] : m.fromMe ? conn.user.jid : m.sender
    
    // إشعار بالبدء بأسلوب غوكو بلاك
    await m.reply('🌑 *جاري تحطيم الصورة إلى بكسلات... انتظر قليلاً* 🥊')

    try {
        // جلب صورة البروفيل
        let avatar = await conn.profilePictureUrl(who, 'image').catch((_) => 'https://telegra.ph/file/24fa902ead26340f3df2c.png')
        
        // رابط المعالجة
        let pixelateUrl = global.API('https://some-random-api.com', '/canvas/pixelate', {
            avatar: avatar
        })

        await conn.sendFile(
            m.chat,
            pixelateUrl,
            'pixel.png',
            '🌀 *تـم بـكـسـلـة الـصـورة بـنـجـاح!!*\n> 𝐃𝐄𝐌𝐎𝐍𝐈𝐎 🌑 𝐆𝐎𝐊𝐔 𝐁𝐋𝐀𝐂𝐊',
            m
        )
    } catch (e) {
        console.log(e)
        m.reply('❌ *حدث خطأ أثناء معالجة الصورة. تأكد من أن المستخدم يضع صورة بروفيل.*')
    }
}

handler.help = ['pixel']
handler.tags = ['maker']
// أوامر التشغيل بالعربية: بكسل، بكسلة، pixel
handler.command = /^(pixel|pixelar|difuminar|بكسل|بكسلة)$/i

export default handler
