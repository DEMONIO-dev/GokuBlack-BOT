import fs from 'fs'
import translate from '@vitalets/google-translate-api'
import moment from 'moment-timezone'
import ct from 'countries-and-timezones'
import { parsePhoneNumber } from 'libphonenumber-js'
import fetch from 'node-fetch'
import { xpRange } from '../lib/levelling.js'
const {levelling} = '../lib/levelling.js'
import PhoneNumber from 'awesome-phonenumber'
import { promises } from 'fs'
import { join } from 'path'
import chalk from 'chalk'

let handler = async (m, {conn, usedPrefix, usedPrefix: _p, __dirname, text, command}) => {
if (m.fromMe) return
let chat = global.db.data.chats[m.chat]
let user = global.db.data.users[m.sender]
let bot = global.db.data.settings[conn.user.jid] || {}

// --- إعدادات أوامر الحالة (مترجمة بالعربية) ---
const commandsConfig = [
{
comando: (bot.restrict ? 'off ' : 'on ') + 'التقييد , restrict',
descripcion: bot.restrict ? '✅ ' + 'مفعل' : '❌ ' + 'معطل',
contexto: 'صلاحيات البوت العامة',
showPrefix: true
},
{
comando: (bot.antiCall ? 'off ' : 'on ') + 'مضاد_المكالمات , anticall',
descripcion: bot.antiCall ? '✅ ' + 'مفعل' : '❌ ' + 'معطل',
contexto: 'منع استقبال المكالمات',
showPrefix: true
},
{
comando: (bot.jadibotmd ? 'off ' : 'on ') + 'بوت_فرعي , jadibot',
descripcion: bot.jadibotmd ? '✅ ' + 'مفعل' : '❌ ' + 'معطل',
contexto: 'السماح بصنع بوتات فرعية',
showPrefix: true
},
{
comando: (bot.antiSpam ? 'off ' : 'on ') + 'مضاد_السبام , antispam',
descripcion: bot.antiSpam ? '✅ ' + 'مفعل' : '❌ ' + 'معطل',
contexto: 'إرسال تحذيرات عند السبام',
showPrefix: true
},
{
comando: (global.opts['self'] ? 'on ' : 'off ') + 'عام , public',
descripcion: global.opts['self'] ? '❌' + 'معطل (خاص)' : '✅' + 'مفعل (عام)',
contexto: 'جعل البوت متاحاً للجميع',
showPrefix: true
},
{
comando: m.isGroup ? (chat.welcome ? 'off ' : 'on ') + 'ترحيب , welcome' : false,
descripcion: m.isGroup ? (chat.welcome ? '✅ ' + 'مفعل' : '❌ ' + 'معطل') : false,
contexto: 'تفعيل رسائل الترحيب في المجموعات',
showPrefix: true
},
{
comando: m.isGroup ? (chat.modohorny ? 'off ' : 'on ') + 'منحرف , modehorny' : false,
descripcion: m.isGroup ? (chat.modohorny ? '✅ ' + 'مفعل' : '❌ ' + 'معطل') : false,
contexto: 'أوامر محتوى الكبار',
showPrefix: true
},
{
comando: m.isGroup ? (chat.antilink ? 'off ' : 'on ') + 'مضاد_الروابط , antilink' : false,
descripcion: m.isGroup ? (chat.antilink ? '✅ ' + 'مفعل' : '❌ ' + 'معطل') : false,
contexto: 'حذف روابط واتساب تلقائياً',
showPrefix: true
}
]

try {
let _package = JSON.parse(await promises.readFile(join(__dirname, '../package.json')).catch((_) => ({}))) || {}
let {exp, limit, level, role} = global.db.data.users[m.sender]
let {min, xp, max} = xpRange(level, global.multiplier)
let name = await conn.getName(m.sender)
let d = new Date(new Date() + 3600000)
let locale = 'ar'
let week = d.toLocaleDateString(locale, {weekday: 'long'})
let date = d.toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' })

let _uptime = process.uptime() * 1000
let uptime = clockString(_uptime)
let totalreg = Object.keys(global.db.data.users).length
let rtotalreg = Object.values(global.db.data.users).filter((user) => user.registered == true).length

let taguser = '@' + m.sender.split('@s.whatsapp.net')[0]
let pareja = global.db.data.users[m.sender].pasangan
const numberToEmoji = {0: '0️⃣', 1: '1️⃣', 2: '2️⃣', 3: '3️⃣', 4: '4️⃣', 5: '5️⃣', 6: '6️⃣', 7: '7️⃣', 8: '8️⃣', 9: '9️⃣'}
let lvl = level
let emoji = Array.from(lvl.toString()).map((digit) => numberToEmoji[digit] || '❓').join('')

// إعداد الوقت والمنطقة
moment.locale('ar')
let lugarMoment = moment().tz('Africa/Cairo')
let formatDate = lugarMoment.format('llll')
let nombreLugar = 'مـصـر'
let ciudad = 'القاهرة'

let margen = '*··················································*'
let menu =
`مرحباً بك يا *${user.genero === 0 ? '👤' : user.genero == 'Ocultado 🕶️' ? '🕶️' : user.genero == 'Mujer 🚺' ? '🚺' : user.genero == 'Hombre 🚹' ? '🚹' : '👤'} ${user.registered === true ? user.name : taguser}* ${(conn.user.jid == global.conn.user.jid ? '' : `\n*أنا بوت فرعي من: https://wa.me/${global.conn.user.jid.split`@`[0]}*`) || ''}

> *_${formatDate}_*
> \`${nombreLugar} - ${ciudad}\`

${margen}

> 🌟 *مـعـلـومـات عـامـة* 🌟 

*❰❰ إجمالي المستخدمين ❱❱* ➺ \`\`\`${Object.keys(global.db.data.users).length}\`\`\`

*❰❰ المسجلين ❱❱* ➺ \`\`\`${rtotalreg}/${totalreg}\`\`\`    

*❰❰ وقت التشغيل ❱❱* ➺ \`\`\`${uptime}\`\`\`

*❰❰ الإصدار ❱❱* ➺ \`\`\`${vs}\`\`\`

*❰❰ الوضع ❱❱* ➺ \`${global.opts['self'] ? 'خـاص' : 'عـام'}\`

*❰❰ المجموعات المحظورة ❱❱* ➺ \`\`\`${Object.entries(global.db.data.chats).filter((chat) => chat[1].isBanned).length}\`\`\`

*❰❰ المحظورين ❱❱* ➺ \`\`\`${Object.entries(global.db.data.users).filter((user) => user[1].banned).length}\`\`\`

${margen}

> ✨ *مـعـلـومـات الـمـسـتـخـدم* ✨

*❰❰ نوع التسجيل ❱❱*
➺ ${user.registered === true ? `_${user.registroC === true ? '🗂️ تسجيل كامل' : '📑 تسجيل سريع'}_` : '❌ _غير مسجل_'}

*❰❰ حالتي ❱❱*
➺ ${typeof user.miestado !== 'string' ? '❌ *للتغيير استخدم:* _' + usedPrefix + 'miestado_' : '_أشعر بـ ' + user.miestado + '_'}

*❰❰ التسجيل ❱❱*
➺ ${user.registered === true ? '✅ مسجل' : '❌ *سجل باستخدام:* _' + usedPrefix + 'verificar_'}

*❰❰ الباقة المميزة ❱❱* ➺ ${user.premiumTime > 0 ? '✅ مستخدم مميز' : '❌ *للاشتراك:* _' + usedPrefix + 'premium_'}

*❰❰ الرتبة ❱❱* ➺ ${role}

*❰❰ المستوى ❱❱*
➺ ${emoji} \`${user.exp - min}/${xp}\`

*❰❰ الشريك ❱❱*
➺ ${pareja ? `${name} 💕 ${conn.getName(pareja)}` : `🛐 لا يوجد شريك حالياً`}

*❰❰ الهوايات ❱❱* ➺ ${user.pasatiempo === 0 ? '*لم يتم التسجيل*' : user.pasatiempo + '\n'}

${margen}

> 💫 *مـعـلـومـات الـبـوت* 💫\n
${generateCommand(commandsInfo, usedPrefix)}

${margen}

> 💻 *أوامـر الـبـوت الـفـرعـي*\n
${generateCommand(commandsJadiBot, usedPrefix)}

${margen}

> 🎡 *الألـعـاب* 🎡\n
${generateCommand(commandsGames, usedPrefix)}

${margen}

> ✨ *الـذكاء الاصـطـنـاعـي* ✨\n
${generateCommand(commandsAI, usedPrefix)}

${margen}

> ⚙️ *الإعـدادات* ⚙️
${
  m.isGroup
    ? `_✅ ➤ مفعل_
_❌ ➤ معطل_`
    : `لمشاهدة الإعدادات استخدم: *${usedPrefix}on* أو *${usedPrefix}off*`
}\n
${generateCommand(commandsConfig, usedPrefix).replace(/≡/g, '𖡡')}

${margen}

> 🪄 *قـسـم الـتـحـمـيـل* 🪄

✓ _${usedPrefix}imagen | image_
✓ _${usedPrefix}play | play2_
✓ _${usedPrefix}tiktok_
✓ _${usedPrefix}facebook | fb_
✓ _${usedPrefix}instagram_
✓ _${usedPrefix}mediafire_

> 🌐 *أوامـر الـمـجـمـوعـات* 🌐

✓ _${usedPrefix}add | kick_
✓ _${usedPrefix}promote | demote_
✓ _${usedPrefix}group open | close_
✓ _${usedPrefix}tagall | hidetag_

> 💎 *لـلـمـطـور فـقـط* 💎

✓ _${usedPrefix}join | restart_
✓ _${usedPrefix}update | bc_
✓ _${usedPrefix}addprem | delprem_
`.trim()

await conn.sendFile(m.chat, gataVidMenu, 'gata.mp4', menu, fkontak, false, {
contextInfo: {
externalAdReply: {
mediaUrl: null,
mediaType: 1,
description: null,
title: '𝐆𝐎𝐊𝐔 𝐁𝐋𝐀𝐂𝐊 𝐁𝐎𝐓 𝐌𝐃',
body: ' 𝐃𝐄𝐌𝐎𝐍𝐈𝐎 🌑 الـمـطـور ',
previewType: 0,
thumbnail: imagen4,
sourceUrl: redesMenu
}
}
})

} catch (e) {
console.log(e)
await m.reply('❌ حدث خطأ في عرض القائمة الكاملة')
}
}

handler.command = /^(menucompleto|allmenu|\?|اوامر_كاملة)$/i
handler.register = true
export default handler

function clockString(ms) {
let h = isNaN(ms) ? '--' : Math.floor(ms / 3600000)
let m = isNaN(ms) ? '--' : Math.floor(ms / 60000) % 60
let s = isNaN(ms) ? '--' : Math.floor(ms / 1000) % 60
return [h, m, s].map((v) => v.toString().padStart(2, 0)).join(':')
}

function generateCommand(commandsArray, usedPrefix) {
if (!commandsArray) return ''
const formattedCommands = commandsArray
.map((command, index, array) => {
const prefix = command.showPrefix ? usedPrefix : ''
let cmd = command.comando
if (typeof cmd === 'function') cmd = cmd()
let desc = command.descripcion
if (typeof desc === 'function') desc = desc()
let context = command.contexto
if (typeof context === 'function') context = context()

let message = ''
if (cmd) {
message += `✓ \`${prefix}${cmd}\``
if (desc) message += `\n≡ \`\`\`${desc}\`\`\``
if (context) message += '\nⓘ _' + context + '_'
}
return message
})
.filter(msg => msg !== '')
return formattedCommands.join('\n')
}

// --- مصفوفات الأوامر مترجمة ---
const commandsInfo = [
{comando: 'حسابات , accounts', descripcion: false, contexto: 'الحسابات الرسمية للمطور', showPrefix: true},
{comando: 'حالة_البوت , status', descripcion: false, contexto: 'معلومات تشغيل النظام', showPrefix: true},
{comando: 'سرعة , ping', descripcion: false, contexto: 'قياس سرعة الاستجابة', showPrefix: true}
]

const commandsJadiBot = [
{comando: 'بوت_فرعي , jadibot', descripcion: false, contexto: 'ربط رقمك كبوت فرعي', showPrefix: true},
{comando: 'إيقاف , stop', descripcion: false, contexto: 'إيقاف البوت الفرعي مؤقتاً', showPrefix: true}
]

const commandsGames = [
{comando: 'رياضيات , math', descripcion: '"سهل، متوسط، صعب"', contexto: 'لعبة العمليات الحسابية', showPrefix: true},
{comando: 'حجرة_ورقة_مقص , ppt', descripcion: false, contexto: 'اللعبة الكلاسيكية ضد البوت', showPrefix: true},
{comando: 'اكس_او , ttt', descripcion: 'اسم الغرفة', contexto: 'لعبة الذكاء الشهيرة', showPrefix: true}
]

const commandsAI = [
{comando: 'ذكاء , ia', descripcion: 'نص السؤال', contexto: 'التحدث مع الذكاء الاصطناعي', showPrefix: true},
{comando: 'تخيل , imagine', descripcion: 'وصف الصورة', contexto: 'تحويل النص إلى صورة بالذكاء', showPrefix: true}
]
