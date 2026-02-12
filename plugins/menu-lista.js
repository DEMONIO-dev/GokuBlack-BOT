// Botones interactivos adptados y funcionando por Gata Dios (GataNina-Li)

//QUEDO OBSOLETO DE NUEVO CULPA DE WHATSAPP BUG :v
import { getDevice } from '@whiskeysockets/baileys'
import fs from 'fs'
import moment from 'moment-timezone'
import fetch from 'node-fetch'
import { xpRange } from '../lib/levelling.js'
const {levelling} = '../lib/levelling.js'
import PhoneNumber from 'awesome-phonenumber'
import { promises } from 'fs'
import { join } from 'path'
let handler = async (m, {conn, usedPrefix, usedPrefix: _p, __dirname, text, command}) => {
const dispositivo = await getDevice(m.key.id)
try {
let _package = JSON.parse(await promises.readFile(join(__dirname, '../package.json')).catch((_) => ({}))) || {}
let {exp, limit, level, role} = global.db.data.users[m.sender]
let {min, xp, max} = xpRange(level, global.multiplier)
let name = await conn.getName(m.sender)
let d = new Date(new Date() + 3600000)
let locale = 'es'
let weton = ['Pahing', 'Pon', 'Wage', 'Kliwon', 'Legi'][Math.floor(d / 84600000) % 5]
let week = d.toLocaleDateString(locale, {weekday: 'long'})
let date = d.toLocaleDateString(locale, {
day: 'numeric',
month: 'long',
year: 'numeric'
})
let dateIslamic = Intl.DateTimeFormat(locale + '-TN-u-ca-islamic', {
day: 'numeric',
month: 'long',
year: 'numeric'
}).format(d)
let time = d.toLocaleTimeString(locale, {
hour: 'numeric',
minute: 'numeric',
second: 'numeric'
})
let _uptime = process.uptime() * 1000
let _muptime
if (process.send) {
process.send('uptime')
_muptime =
(await new Promise((resolve) => {
process.once('message', resolve)
setTimeout(resolve, 1000)
})) * 1000
}
let {money, joincount} = global.db.data.users[m.sender]
let user = global.db.data.users[m.sender]
let muptime = clockString(_muptime)
let uptime = clockString(_uptime)
let totalreg = Object.keys(global.db.data.users).length
let rtotalreg = Object.values(global.db.data.users).filter((user) => user.registered == true).length
let replace = {
'%': '%',
p: _p,
uptime,
muptime,
me: conn.getName(conn.user.jid),
npmname: _package.name,
npmdesc: _package.description,
version: _package.version,
exp: exp - min,
maxexp: xp,
totalexp: exp,
xp4levelup: max - exp,
github: _package.homepage ? _package.homepage.url || _package.homepage : '[unknown github url]',
level,
limit,
name,
weton,
week,
date,
dateIslamic,
time,
totalreg,
rtotalreg,
role,
readmore: readMore
}
text = text.replace(new RegExp(`%(${Object.keys(replace).sort((a, b) => b.length - a.length).join`|`})`, 'g'), (_, name) => '' + replace[name])
let who = m.mentionedJid && m.mentionedJid[0] ? m.mentionedJid[0] : m.fromMe ? conn.user.jid : m.sender
let mentionedJid = [who]
let username = conn.getName(who)
let taguser = '@' + m.sender.split('@s.whatsapp.net')[0]
let pp = gataVidMenu
let vn = 'https://qu.ax/bfaM.mp3'
let pareja = global.db.data.users[m.sender].pasangan
//let fsizedoc = '1'.repeat(10)
//let adReply = { fileLength: fsizedoc, seconds: fsizedoc, contextInfo: { forwardingScore: fsizedoc, externalAdReply: { showAdAttribution: true, title: wm, body: '👋 ' + username, mediaUrl: ig, description: 'Hola', previewType: 'PHOTO', thumbnail: await(await fetch(gataMenu.getRandom())).buffer(), sourceUrl: redesMenu.getRandom() }}}
const numberToEmoji = {0: '0️⃣', 1: '1️⃣', 2: '2️⃣', 3: '3️⃣', 4: '4️⃣', 5: '5️⃣', 6: '6️⃣', 7: '7️⃣', 8: '8️⃣', 9: '9️⃣'}
let lvl = level
let emoji = Array.from(lvl.toString())
.map((digit) => numberToEmoji[digit] || '❓')
.join('')

const lugarFecha = moment().tz('Africa/Cairo')
const horarioFecha = lugarFecha.format('dddd, DD [من] MMMM [سنة] YYYY || HH:mm A')

if (!m.isWABusiness && !/web|desktop|unknown/gi.test(dispositivo)) {
let menu = `⎔ \`\`\`${horarioFecha}\`\`\`
⎔ *إجمالي المستخدمين* ➺ _${Object.keys(global.db.data.users).length}_ 
⎔ *المسجلين »* ${rtotalreg}/${totalreg}    
⎔ *وقت التشغيل* ➺ _${uptime}_ 
⎔ *الإصدار* ➺ _${vs}_
⎔ *الوضع ➺* _${global.opts['self'] ? 'خـاص' : 'عـام'}_
⎔ *المجموعات المحظورة* ➺ _${Object.entries(global.db.data.chats).filter((chat) => chat[1].isBanned).length}_ 
⎔ *المستخدمين المحظورين* ➺ _${Object.entries(global.db.data.users).filter((user) => user[1].banned).length}_ ${(conn.user.jid == global.conn.user.jid ? '' : `\n⎔ *أنا بوت فرعي من: https://wa.me/${global.conn.user.jid.split`@`[0]}*`) || ''}

✨ *◜معلومات المستخدم◞* ✨
⊜ *نوع التسجيل »* ${user.registered === true ? `_${user.registroC === true ? 'تسجيل كامل 🗂️' : 'تسجيل سريع 📑'}_` : '❌ _غير مسجل_'}
⊜ *حالتـي »* ${typeof user.miestado !== 'string' ? '❌ _' + usedPrefix + 'miestado_' : '_أشعر بـ ' + user.miestado + '_'}
⊜ *التسجيـل »* ${user.registered === true ? '✅' : '❌ _' + usedPrefix + 'verificar_'}
⊜ *الباقة المميزة »* ${user.premiumTime > 0 ? '✅' : '❌ _' + usedPrefix + 'pase premium_'}
⊜ *الرتبـة »* ${role}
⊜ *المستـوى »* ${emoji} || ${user.exp - min}/${xp}
⊜ *الشريـك* ${pareja ? `\n*»* ${name} 💕 ${conn.getName(pareja)}` : `🛐 لا يوجد شريك`}
⊜ *الهوايات* ➺ ${user.pasatiempo === 0 ? '*لم تسجل*' : user.pasatiempo + '\n'}
⊜ *الخبرة ➟* ${exp} ⚡
⊜ *الألماس ➟* ${limit} 💎
⊜ *العملات ➟* ${money} 🐈
⊜ *الرموز ➟* ${joincount} 🪙`.trim()

const buttonParamsJson = JSON.stringify({
title: 'قائمة الأوامر',
description: 'استكشف أقسام غوكو بلاك بوت',
sections: [
{
title: 'ℹ️ معلومات',
highlight_label: 'Popular',
rows: [
{
header: '✅ الحسابات',
title: '🔓 للجميع',
description: 'الحسابات الرسمية للمطور والاشعارات',
id: usedPrefix + 'cuentasgb'
},
{header: '📢 المجموعات والقنوات', title: '🔓 للجميع', description: 'انضم إلينا الآن!', id: usedPrefix + 'grupos'},
{
header: '🎁 دعم المشروع',
title: '🔓 للجميع',
description: 'ادعم استمرارية البوت من خلال التبرع',
id: usedPrefix + 'donar'
}
]
},
{
title: '🔖 اختصارات',
highlight_label: 'Popular',
rows: [
{
header: '🆕 كن بوت (كود)',
title: '🔓 للجميع',
description: 'اربط رقمك كبوت فرعي عبر كود الربط',
id: usedPrefix + 'serbot --code'
},
{header: '🤖 كن بوت (QR)', title: '🔓 للجميع', description: 'اربط رقمك كبوت فرعي عبر الـ QR', id: usedPrefix + 'serbot'},
{
header: '🚄 السرعة',
title: '🔓 للجميع',
description: 'لمعرفة سرعة استجابة البوت',
id: usedPrefix + 'ping'
},
{header: '😺 الحالة', title: '🔓 للجميع', description: 'معرفة حالة تشغيل البوت', id: usedPrefix + 'estado'}
]
},
{
title: 'Ⓜ️ القوائم',
highlight_label: 'Popular',
rows: [{header: '⭐ القائمة الكاملة', title: '', description: 'عرض جميع أوامر البوت', id: usedPrefix + 'allmenu'}]
}
]
})
const interactiveMessage = {
body: {text: menu},
footer: {text: wm + ` \nإذا لم يعمل أي شيء استخدم الأمر *${usedPrefix}menu2*`},
header: {
title: `⭐ *------- القائمة الجديدة -------* ⭐\nمرحباً بك *${user.genero === 0 ? '👤' : user.genero == 'Ocultado 🕶️' ? '🕶️' : user.genero == 'Mujer 🚺' ? '🚺' : user.genero == 'Hombre 🚹' ? '🚹' : '👤'} ${user.registered === true ? user.name : taguser} 💖*`,
subtitle: 'test4',
hasMediaAttachment: false
},
nativeFlowMessage: {
buttons: [
{
name: 'single_select',
buttonParamsJson
}
]
}
}
const message = {messageContextInfo: {deviceListMetadata: {}, deviceListMetadataVersion: 2}, interactiveMessage}
await conn.relayMessage(m.chat, {viewOnceMessage: {message}}, {})
} else {
let menu =
`مرحباً بك *${user.genero === 0 ? '👤' : user.genero == 'Ocultado 🕶️' ? '🕶️' : user.genero == 'Mujer 🚺' ? '🚺' : user.genero == 'Hombre 🚹' ? '🚹' : '👤'} ${user.registered === true ? user.name : taguser} 💖*

⎔ \`\`\`${horarioFecha}\`\`\`
⎔ *إجمالي المستخدمين* ➺ _${Object.keys(global.db.data.users).length}_ 
⎔ *المسجلين »* ${rtotalreg}/${totalreg}    
⎔ *وقت التشغيل* ➺ _${uptime}_ 
⎔ *الإصدار* ➺ _${vs}_
⎔ *الوضع ➺* _${global.opts['self'] ? 'خـاص' : 'عـام'}_
⎔ *المجموعات المحظورة* ➺ _${Object.entries(global.db.data.chats).filter((chat) => chat[1].isBanned).length}_ 
⎔ *المستخدمين المحظورين* ➺ _${Object.entries(global.db.data.users).filter((user) => user[1].banned).length}_ ${(conn.user.jid == global.conn.user.jid ? '' : `\n⎔ *أنا بوت فرعي من: https://wa.me/${global.conn.user.jid.split`@`[0]}*`) || ''}

✨ *◜معلومات المستخدم◞* ✨
⊜ *نوع التسجيل »* ${user.registered === true ? `_${user.registroC === true ? 'تسجيل كامل 🗂️' : 'تسجيل سريع 📑'}_` : '❌ _غير مسجل_'}
⊜ *حالتـي »* ${typeof user.miestado !== 'string' ? '❌ _' + usedPrefix + 'miestado_' : '_أشعر بـ ' + user.miestado + '_'}
⊜ *التسجيـل »* ${user.registered === true ? '✅' : '❌ _' + usedPrefix + 'verificar_'}
⊜ *الباقة المميزة »* ${user.premiumTime > 0 ? '✅' : '❌ _' + usedPrefix + 'pase premium_'}
⊜ *الرتبـة »* ${role}
⊜ *المستـوى »* ${emoji} || ${user.exp - min}/${xp}
⊜ *الشريـك* ${pareja ? `\n*»* ${name} 💕 ${conn.getName(pareja)}` : `🛐 لا يوجد شريك`}
⊜ *الهوايات* ➺ ${user.pasatiempo === 0 ? '*لم تسجل*' : user.pasatiempo + '\n'}
⊜ *الخبرة ➟* ${exp} ⚡
⊜ *الألماس ➟* ${limit} 💎
⊜ *العملات ➟* ${money} 🐈
⊜ *الرموز ➟* ${joincount} 🪙

*╭━〔 🐈 خيارات القائمة 🐈 〕⬣*
┃
┃Ⓜ️ _*القائمة الكاملة*_ Ⓜ️
┃➺ _${usedPrefix}menucompleto | allmenu_
┃
┃🔊 _*قائمة الصوتيات*_ 🔊
┃➺ _${usedPrefix}menuaudio | menuaudios_
┃
┃💫 _قائمة المعلومات_ 💫
┃➺ _${usedPrefix}infomenu_
┃
┃👾 _قائمة الألعاب_ 👾
┃➺ _${usedPrefix}juegosmenu_
┃
┃🚀 _قائمة التحميل_ 🚀
┃➺ _${usedPrefix}descargasmenu_
┃
┃🔐 _قائمة المجموعات_ 🔐
┃➺ _${usedPrefix}grupomenu_
┃
┃🧸 _قائمة الملصقات_ 🧸
┃➺ _${usedPrefix}stickermenu_
┃
┃🛠️ _قائمة الأدوات_ 🛠️
┃➺ _${usedPrefix}herramientasmenu_
┃
┃⛩️ _قائمة عشوائية_ ⛩️
┃➺ _${usedPrefix}randommenu_
┃
┃🛰️ _قائمة المحولات_ 🛰️
┃➺ _${usedPrefix}convertidormenu_
┃
┃🎈 _قائمة البحث_ 🎈
┃➺ _${usedPrefix}buscarmenu_
┃
┃🎧 _تأثيرات الصوت_ 🎧
┃➺ _${usedPrefix}audioefectomenu_
┃
┃🔞 _قائمة للكبار_ 🔞
┃➺ _${usedPrefix}menu18 | hornymenu_
┃
┃⚗️ _قائمة RPG_ ⚗️
┃➺ _${usedPrefix}rpgmenu_
┃
┃⛺ _قائمة الصانع_ ⛺
┃➺ _${usedPrefix}makermenu_
┃
┃💮 _قائمة الشعارات 1_ 💮
┃➺ _${usedPrefix}menulogos2_
┃
┃🌅 _قائمة الشعارات 2_ 🌅
┃➺ _${usedPrefix}menulogos2_
┃
┃💎 _قائمة المطور_ 💎
┃➺ _${usedPrefix}ownermenu_
┃
┃✅ *_الحسابات الرسمية_* ✅
┃➺ _${usedPrefix}cuentasgatabot | cuentasgb_
┃
*╰━━━━━━━━━━━━━⬣*`.trim()
await conn.sendFile(m.chat, gataImg, 'lp.jpg', menu, fkontak, false, {
contextInfo: {
externalAdReply: {
mediaUrl: null,
mediaType: 1,
description: null,
title: gt,
body: ' 𝐆𝐎𝐊𝐔 𝐁𝐋𝐀𝐂𝐊 𝐁𝐎𝐓 𝐌𝐃 - 𝐃𝐄𝐌𝐎𝐍𝐈𝐎 ',
previewType: 0,
thumbnail: imagen4,
sourceUrl: redesMenu
}
}
})
await conn.sendMessage(m.chat, {audio: {url: vn}, fileName: 'error.mp3', mimetype: 'audio/mp4', ptt: true}, {quoted: m})
}
} catch (e) {
await m.reply('*حدث خطأ أثناء محاولة عرض القائمة، يرجى إبلاغ المطور.*')
console.log(e)
}
}

handler.command = /^(menu|menú|memu|memú|help|2help|commands|commandos|اوامر|منيو)$/i
export default handler

const more = String.fromCharCode(8206)
const readMore = more.repeat(4001)
function clockString(ms) {
let h = isNaN(ms) ? '--' : Math.floor(ms / 3600000)
let m = isNaN(ms) ? '--' : Math.floor(ms / 60000) % 60
let s = isNaN(ms) ? '--' : Math.floor(ms / 1000) % 60
return [h, m, s].map((v) => v.toString().padStart(2, 0)).join(':')
}
