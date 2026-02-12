import axios from 'axios'

let handler = async (m, {conn, text, usedPrefix, command}) => {
    // التحقق من إدخال الرابط
    if (!text) throw `*⚠️ تنبيه:* يرجى إدخال الرابط الذي تريد تقصيره.\n\n*مثال:* ${usedPrefix + command} https://www.google.com`

    try {
        // طلب تقصير الرابط من API
        let json = await axios.get(`https://tinyurl.com/api-create.php?url=${encodeURIComponent(text)}`)
        
        if (!json.data) throw 'خطأ في الاستجابة'

        let hasil = `✅ *تم تقصير الرابط بنجاح:*\n\n*الرابط المختصر:*\n${json.data}`.trim()
        
        m.reply(hasil)

    } catch (e) {
        console.log(e)
        await m.reply(`❌ *خطأ:* تأكد من أن الرابط صحيح ويبدأ بـ http أو https.`)
    }
}

handler.help = ['short <link>']
handler.tags = ['tools']
// إضافة "قصير" و "تقصير" كأوامر عربية
handler.command = /^(tinyurl|short|acortar|corto|قصير|تقصير|رابط)$/i

export default handler
