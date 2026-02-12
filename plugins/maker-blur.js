const handler = async (m, {conn, usedPrefix}) => {
    // تحديد المستخدم المستهدف (منشن، رد، أو صاحب الرسالة)
    const who = m.quoted ? m.quoted.sender : m.mentionedJid && m.mentionedJid[0] ? m.mentionedJid[0] : m.fromMe ? conn.user.jid : m.sender
    
    // إرسال رسالة انتظار بسيطة
    await m.reply('🌑 *جاري معالجة الصورة بقوة غوكو بلاك...*')

    try {
        const avatar = await conn.profilePictureUrl(who, 'image').catch((_) => 'https://telegra.ph/file/24fa902ead26340f3df2c.png')
        
        const blurUrl = global.API('https://some-random-api.com', '/canvas/blur', { avatar })

        conn.sendFile(
            m.chat,
            blurUrl,
            'blur.png',
            '✨ *تـم تـمـويـه الـصـورة بـنـجـاح!!*\n> 𝐃𝐄𝐌𝐎𝐍𝐈𝐎 🌑 𝐆𝐎𝐊𝐔 𝐁𝐋𝐀𝐂𝐊',
            m
        )
    } catch (e) {
        m.reply('❌ *حدث خطأ أثناء جلب الصورة، تأكد من أن المستخدم يضع صورة بروفيل.*')
    }
}

handler.help = ['blur']
handler.tags = ['maker']
// أوامر التشغيل بالعربية: تغبيش، تمويه، blur
handler.command = /^(blur|difuminar2|تغبيش|تمويه)$/i

export default handler
