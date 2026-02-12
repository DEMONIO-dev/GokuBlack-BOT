let handler = async (m, {conn, text, usedPrefix, command}) => {
    // التحقق مما إذا كان هناك نص مكتوب أو مقتبس (quoted)
    let teks = text ? text : m.quoted && m.quoted.text ? m.quoted.text : ''
    
    if (!teks) {
        throw `🌑 *مـاذا تـريـد أن أكـتـب؟* 🌑\n\n*يـرجـى اسـتـخدام الأمـر كـالـتـالي:* \n💫 *${usedPrefix + command} [النص]*\n\n*مثال:* \n💫 *${usedPrefix + command}* غوكو بلاك هو الأقوى`
    }

    // إشعار بالبدء
    await m.reply('🌑 *جاري الكتابة بقوة الحبر الأسود...* ✍🏻')

    try {
        // استدعاء الـ API لتحويل النص لصورة
        let img = global.API('fgmods', '/api/maker/txt', { text: teks }, 'apikey')

        await conn.sendFile(
            m.chat, 
            img, 
            'text.png', 
            `✍🏻 *تـمـت الـكـتـابـة بـنـجـاح!!*\n\n> 𝐃𝐄𝐌𝐎𝐍𝐈𝐎 🌑 𝐆𝐎𝐊𝐔 𝐁𝐋𝐀𝐂𝐊`, 
            m
        )
    } catch (e) {
        console.log(e)
        m.reply('❌ *حدث خطأ أثناء محاولة الكتابة، حاول مرة أخرى لاحقاً.*')
    }
}

handler.help = ['txt']
handler.tags = ['maker']
// أوامر التشغيل بالعربية: اكتب، كتابه، txt
handler.command = /^(txt|escribir|escribe|اكتب|كتابه)$/i

export default handler
