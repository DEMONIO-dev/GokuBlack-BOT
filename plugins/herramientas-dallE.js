import axios from 'axios'

const handler = async (m, {conn, args, usedPrefix, command}) => {
    // التحقق من وجود نص للوصف
    if (!args[0]) {
        await conn.reply(
            m.chat,
            `*⚠️ يا DEMONIO، أدخل وصفاً لإنشاء صورة بالذكاء الاصطناعي (DALL-E).*\n\n*✨ أمثلة:*\n*• ${usedPrefix + command} قطط تبكي في الفضاء*\n*• ${usedPrefix + command} ذئب أبيض يطارد غزالة في غابة مظلمة.*`,
            m
        )
        return
    }

    const prompt = args.join(' ')
    const apiUrl = `https://eliasar-yt-api.vercel.app/api/ai/text2img?prompt=${encodeURIComponent(prompt)}`

    try {
        await m.react('⏳') // إظهار رد فعل "انتظار"
        await conn.sendMessage(m.chat, {text: '*⌛ جاري إنشاء الصورة، يرجى الانتظار...*'}, {quoted: m})

        const response = await axios.get(apiUrl, {responseType: 'arraybuffer'})

        // إرسال الصورة بعد التحميل
        await conn.sendMessage(m.chat, {image: Buffer.from(response.data)}, {quoted: m})
        await m.react('✅') // إظهار رد فعل "تم بنجاح"
    } catch (error) {
        console.error('Error al generar la imagen:', error)
        await m.react('❌') // إظهار رد فعل "خطأ"
        await conn.reply(m.chat, '❌ *فشل إنشاء الصورة:* حدث خطأ ما. حاول مرة أخرى بوصف مختلف أو في وقت لاحق.', m)
    }
}

handler.command = ['dalle', 'dall-e', 'صورة', 'ارسم']
handler.help = ['dalle <وصف>', 'ارسم <وصف>']
handler.tags = ['tools']

export default handler
