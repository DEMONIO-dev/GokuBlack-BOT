import gtts from 'node-gtts'
import { readFileSync, unlinkSync } from 'fs'
import { join } from 'path'

const defaultLang = 'ar' // تم تغيير اللغة الافتراضية للعربية يا DEMONIO

let handler = async (m, {conn, args, usedPrefix, command}) => {
    let lang = args[0]
    let text = args.slice(1).join(' ')
    
    // التحقق من كود اللغة (مثل ar, en, es)
    if ((args[0] || '').length !== 2) {
        lang = defaultLang
        text = args.join(' ')
    }
    
    // إذا لم يوجد نص، نأخذ النص من الرسالة المقتبسة
    if (!text && m.quoted?.text) text = m.quoted.text
    if (!text) throw `🥊 *يا ${name}، أدخل النص الذي تريد من GOKU BLACK قراءته!*\n\n*مثال:* ${usedPrefix + command} مديح لـ DEMONIO`

    await conn.sendPresenceUpdate('recording', m.chat)
    
    try {
        let res = await tts(text, lang)
        await conn.sendFile(m.chat, res, 'tts.opus', null, m, true)
        m.react('🗣️')
    } catch (e) {
        console.log(e)
        // محاولة أخيرة باللغة الافتراضية عند الفشل
        try {
            let res = await tts(text, defaultLang)
            await conn.sendFile(m.chat, res, 'tts.opus', null, m, true)
        } catch (err) {
            m.reply(`❌ *فشل محرك الصوت في قراءة النص. تأكد من أن النص ليس طويلاً جداً.*`)
        }
    }
}

handler.help = ['tts <lang> <teks>']
handler.tags = ['tools']
handler.command = /^g?tts|totts|انطق|قول$/i // أضفت أوامر بالعربية

export default handler

function tts(text, lang = 'ar') {
    return new Promise((resolve, reject) => {
        try {
            let tts = gtts(lang)
            // إنشاء مسار مؤقت للملف
            let filePath = join(process.cwd(), './tmp', (1 * new Date()) + '.wav')
            tts.save(filePath, text, () => {
                let res = readFileSync(filePath)
                unlinkSync(filePath) // حذف الملف بعد القراءة لعدم ملء الذاكرة
                resolve(res)
            })
        } catch (e) {
            reject(e)
        }
    })
}
