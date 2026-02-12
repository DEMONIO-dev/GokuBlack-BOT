const handler = async (m, {conn, text}) => {
    // التحقق من وجود النص
    if (!text) throw `🌑 *أيـن الـتـعـلـيـق؟*\n\n*يـرجى كـتـابة نـص لـتـحـويـله إلى تـعلـيـق يـوتـيوب..*\n*مثال:* \n💫 .ytcomment غوكو بلاك كان هنا`

    // إشعار بالبدء
    await m.reply('🌑 *جاري نشر تعليقك في عالم اليوتيوب...* 🎥')

    try {
        // جلب صورة صاحب الرسالة واسمه
        const avatar = await conn.profilePictureUrl(m.sender, 'image').catch((_) => 'https://telegra.ph/file/24fa902ead26340f3df2c.png')
        const username = conn.getName(m.sender)

        // استدعاء الـ API
        const ytUrl = global.API('https://some-random-api.com', '/canvas/youtube-comment', {
            avatar: avatar,
            comment: text,
            username: username
        })

        await conn.sendFile(
            m.chat,
            ytUrl,
            'yt.png',
            '🎥 *تـم نـشـر تـعـلـيـقـك بـنـجـاح!!*\n\n> 𝐃𝐄𝐌𝐎𝐍𝐈𝐎 🌑 𝐆𝐎𝐊𝐔 𝐁𝐋𝐀𝐂𝐊',
            m
        )
    } catch (e) {
        console.log(e)
        m.reply('❌ *فشلت العملية، تأكد من أنك تملك صورة بروفيل واسماً ظاهراً.*')
    }
}

handler.help = ['ytcomment']
handler.tags = ['maker']
// أوامر التشغيل بالعربية: تعليق، يوتيوب، ytcomment
handler.command = /^(ytcomment|تعليق|يوتيوب)$/i

export default handler
