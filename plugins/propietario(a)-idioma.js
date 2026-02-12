import translate from '@vitalets/google-translate-api'
import { ar, en, es, id, pt } from '../lib/idiomas/total-idiomas.js'

let handler = async (m, { conn, args, usedPrefix, command }) => {
    let fkontak = {
        key: { participants: '0@s.whatsapp.net', remoteJid: 'status@broadcast', fromMe: false, id: 'Halo' },
        message: {
            contactMessage: {
                vcard: `BEGIN:VCARD\nVERSION:3.0\nN:Sy;Bot;;;\nFN:y\nitem1.TEL;waid=${m.sender.split('@')[0]}:${m.sender.split('@')[0]}\nitem1.X-ABLabel:Ponsel\nEND:VCARD`
            }
        },
        participant: '0@s.whatsapp.net'
    }

    try {
        // إذا قام المستخدم باختيار لغة معينة
        if (args[0]) {
            let newLang = args[0].toLowerCase()
            let langMap = { 'ar': ar, 'en': en, 'es': es, 'id': id, 'pt': pt }
            let langNames = { 'ar': 'العربية', 'en': 'English', 'es': 'Español', 'id': 'Bahasa Indonesia', 'pt': 'Português' }

            if (langMap[newLang]) {
                global.lenguajeGB = langMap[newLang]
                let successMsg = await translate(`تم تغيير لغة البوت بنجاح إلى:`, { to: newLang, autoCorrect: true })
                
                return await conn.reply(m.chat, `*✅ ${successMsg.text} ${langNames[newLang]}*\n\n*ملاحظة:* التغيير يشمل نصوص الرسائل فقط، الأوامر ستبقى كما هي.`, fkontak)
            }
        }

        // عرض قائمة اللغات المتاحة إذا لم يتم اختيار لغة
        let menuText = `🌎 *إعدادات اللغة - GOKU BLACK BOT MD*\n\n`
        menuText += `يرجى اختيار اللغة التي تريد أن يتحدث بها البوت:\n\n`
        menuText += `✦ \`${usedPrefix + command} ar\` -> (العربية) 🇸🇦\n`
        menuText += `✦ \`${usedPrefix + command} en\` -> (English) 🇺🇸\n`
        menuText += `✦ \`${usedPrefix + command} es\` -> (Español) 🇪🇸\n`
        menuText += `✦ \`${usedPrefix + command} pt\` -> (Português) 🇧🇷\n`
        menuText += `✦ \`${usedPrefix + command} id\` -> (Indonesia) 🇮🇩\n\n`
        menuText += `*DEMONIO*`

        await conn.reply(m.chat, menuText, fkontak)

    } catch (e) {
        console.error(e)
        await m.reply(`*❌ خطأ: لم ينجح تغيير اللغة. يرجى المحاولة لاحقاً.*`)
    }
}

handler.help = ['language']
handler.tags = ['owner']
// تعريب الأوامر
handler.command = /^(idioma|language|لغة|اللغة)$/i
handler.owner = true

export default handler
