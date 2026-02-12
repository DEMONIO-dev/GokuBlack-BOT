import translate from '@vitalets/google-translate-api'
import fetch from 'node-fetch'

let handler = async (m, { args, usedPrefix, command, conn }) => {
    let user = global.db.data.users[m.sender]
    let lang = args[0]
    let text = args.slice(1).join(' ')
    const defaultLang = 'ar'

    // رسالة المساعدة عند عدم إدخال نص
    let msg = `*⚠️ طريقة استخدام مترجم GOKU BLACK:*
    
*ღ ${usedPrefix + command} (اللغة) (النص)*
*ღ مثال:* ${usedPrefix + command} en كيف حالك

> *ملاحظة: إذا لم تحدد كود اللغة، سيتم التحويل للعربية تلقائياً.*`

    if ((args[0] || '').length !== 2) {
        lang = defaultLang
        text = args.join(' ')
    }

    if (!text && m.quoted && m.quoted.text) text = m.quoted.text
    if (!text) return m.reply(msg)

    // قائمة اللغات المختصرة والأساسية (تم تعريبها)
    const idiomas = [
        ['العربية', 'ar'], ['الإنجليزية', 'en'], ['الإسبانية', 'es'], ['الفرنسية', 'fr'],
        ['الألمانية', 'de'], ['الإيطالية', 'it'], ['اليابانية', 'ja'], ['الكورية', 'ko'],
        ['البرتغالية', 'pt'], ['الروسية', 'ru'], ['الصينية', 'zh-CN'], ['التركية', 'tr'],
        ['الهندية', 'hi'], ['الأردية', 'ur'], ['الإندونيسية', 'id']
    ]

    // إنشاء الأقسام للقائمة بشكل ذكي وديناميكي
    const sections = [{
        title: '🌐 اختر اللغة التي تريد الترجمة إليها',
        rows: idiomas.map(([name, code]) => ({
            title: `🪄 ${name}`,
            rowId: `${usedPrefix + command} ${code} ${text}`,
            description: `ترجمة النص إلى ${name} (${code})`
        }))
    }]

    try {
        await m.react('⏳')
        let result = await translate(text, { to: lang, autoCorrect: true })
        
        const listMessage = {
            text: `*📥 الأصل:* ${text}\n\n*📤 الترجمة:* ${result.text}`,
            footer: `*مستخدم مميز: ${user.premium ? '✅' : '❌'}*\n*GOKU BLACK BOT MD*`,
            title: '✨ *مترجم الأكوان* ✨',
            buttonText: '🪄 اختر لغة أخرى 🪄',
            sections
        }

        // إرسال النتيجة مع القائمة
        await conn.sendMessage(m.chat, listMessage, { quoted: m })
        await m.react('✅')

    } catch {
        try {
            // محرك احتياطي في حال فشل الأول (API خارجي)
            let lol = await fetch(`https://api.lolhuman.xyz/api/translate/auto/${lang}?apikey=${lolkeysapi}&text=${encodeURIComponent(text)}`)
            let loll = await lol.json()
            let result2 = loll.result.translated

            await m.reply(`*📤 الترجمة (احتياطي):*\n${result2}`)
        } catch {
            await m.reply(`*❌ خطأ:* لم يتمكن النظام من ترجمة النص. يرجى التأكد من الرابط أو المحاولة لاحقاً.`)
        }
    }
}

handler.help = ['translate']
handler.tags = ['tools']
handler.command = /^(translate|traducir|tr|ترجم|ترجمة)$/i

export default handler
