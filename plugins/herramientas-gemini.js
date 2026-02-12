import fetch from 'node-fetch'

var handler = async (m, {text, usedPrefix, command, conn}) => {
    // التحقق من إدخال نص للسؤال
    if (!text) throw `*⚠️ تنبيه:* يرجى إدخال سؤال أو طلب لاستخدام ذكاء Gemini.\n\n*مثال:* \n*${usedPrefix + command}* اقترح لي أفضل 10 أفلام أكشن\n*${usedPrefix + command}* كود برمجي بلغة JS للعبة بسيطة`

    try {
        // إظهار حالة "يكتب الآن..."
        conn.sendPresenceUpdate('composing', m.chat)
        await m.react('✨')

        // جلب الرد من API الخاص بـ Gemini
        var apii = await fetch(`https://apis-starlights-team.koyeb.app/starlight/gemini?text=${encodeURIComponent(text)}`)
        var res = await apii.json()

        if (!res.result) throw 'خطأ في الاستجابة'

        // إرسال الرد النهائي
        await m.reply(res.result)
        await m.react('✅')

    } catch (e) {
        console.error(e)
        await m.react('❌')
        await m.reply(`❌ *خطأ:* حدثت مشكلة أثناء معالجة طلبك، يرجى المحاولة مرة أخرى لاحقاً.`)
    }
}

handler.help = ['gemini <نص>']
handler.tags = ['ai']
// إضافة "جيميني" و "بوت_ذكاء" كأوامر عربية
handler.command = ['bard', 'gemini', 'جيميني', 'بوت_ذكاء']

handler.premium = false

export default handler
