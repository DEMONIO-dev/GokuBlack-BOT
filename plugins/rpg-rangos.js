import { xpRange } from '../lib/levelling.js'
import PhoneNumber from 'awesome-phonenumber'
import { promises } from 'fs'
import { join } from 'path'

let handler = async (m, {conn, usedPrefix, command, args, usedPrefix: _p, __dirname, isOwner, text, isAdmin, isROwner}) => {
const {levelling} = '../lib/levelling.js'

let {exp, limit, level, role} = global.db.data.users[m.sender]
let {min, xp, max} = xpRange(level, global.multiplier)

let d = new Date(new Date() + 3600000)
let locale = 'ar' // تحويل اللغة للعربية
let week = d.toLocaleDateString(locale, {weekday: 'long'})
let date = d.toLocaleDateString(locale, {
day: 'numeric',
month: 'long',
year: 'numeric'
})
let dateIslamic = Intl.DateTimeFormat(locale + '-u-ca-islamic', {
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
let uptime = clockString(_uptime)
let totalreg = Object.keys(global.db.data.users).length
let rtotalreg = Object.values(global.db.data.users).filter((user) => user.registered == true).length

let who = m.mentionedJid && m.mentionedJid[0] ? m.mentionedJid[0] : m.fromMe ? conn.user.jid : m.sender
let username = conn.getName(who)
let pp = gataVidMenu

let menu = `
╭━━━〔 *الـرُتـب والـأدوار* 〕━━━⬣
👤 *الاسـم:*
${username}
┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
🏅 *رُتـبـتـك الـحـالـيـة:*
${role}
┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
👑 *∞ نـخـبـة الـعـالـم I* 💎🏁
👑 *∞ نـخـبـة الـعـالـم II* 💎🏁
👑 *∞ نـخـبـة الـعـالـم III* 💎🏁
👑 *∞ نـخـبـة الـعـالـم IV* 💎🏁
👑 *∞ نـخـبـة الـعـالـم V* 💎🏁
┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
👑 *نـخـبـة مـطـور I* 🏁
👑 *نـخـبـة مـطـور II* 🏁
👑 *نـخـبـة مـطـور III* 🏁
👑 *نـخـبـة مـطـور IV* 🏁
👑 *نـخـبـة مـطـور V* 🏁
┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
*تـوب أسـتـرال I* ⚜️🔱
*تـوب أسـتـرال II* ⚜️🔱
*تـوب أسـتـرال III* ⚜️🔱
*تـوب أسـتـرال IV* ⚜️🔱
*تـوب أسـتـرال V* ⚜️🔱
┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
*نـجـم سـاطـع I* ☄️
*نـجـم سـاطـع II* ☄️
*نـجـم سـاطـع III* ☄️
*نـجـم سـاطـع IV* ☄️
*نـجـم سـاطـع V* ☄️
┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
*الـأسـطـورة I* 🏆
*الـأسـطـورة II* 🏆
*الـأسـطـورة III* 🏆
*الـأسـطـورة IV* 🏆
*الـأسـطـورة V* 🏆
┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
*الـمـلـحـمـي I* 🛡️
*الـمـلـحـمـي II* 🛡️
*الـمـلـحـمـي III* 🛡️
*الـمـلـحـمـي IV* 🛡️
*الـمـلـحـمـي V* 🛡️
┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
*سـوبـر بـرو I* 🎩
*سـوبـر بـرو II* 🎩
*سـوبـر بـرو III* 🎩
*سـوبـر بـرو IV* 🎩
*سـوبـر بـرو V* 🎩
┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
*مـحـتـرف بـوت I* 😼
*مـحـتـرف بـوت II* 😼
*مـحـتـرف بـوت III* 😼
*مـحـتـرف بـوت IV* 😼
*مـحـتـرف بـوت V* 😼
┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
*مـاسـي I* 💎
*مـاسـي II* 💎
*مـاسـي III* 💎
*مـاسـي IV* 💎
*مـاسـي V* 💎
┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
*ذهـبـي I* 🏅
*ذهـبـي II* 🏅
*ذهـبـي III* 🏅
*ذهـبـي IV* 🏅
*ذهـبـي V* 🏅
┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
*فـضـي I* 🔮
*فـضـي II* 🔮
*فـضـي III* 🔮
*فـضـي IV* 🔮
*فـضـي V* 🔮
┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
*حـديـدي I* 🦾
*حـديـدي II* 🦾
*حـديـدي III* 🦾
*حـديـدي IV* 🦾
*حـديـدي V* 🦾
┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
*الـمـعـلـم I* ⚒️
*الـمـعـلـم II* ⚒️
*الـمـعـلـم III* ⚒️
*الـمـعـلـم IV* ⚒️
*الـمـلـعـم V* ⚒️
┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
*الـمـسـتـكـشـف I* 🪓
*الـمـسـتـكـشـف II* 🪓
*الـمـسـتـكـشـف III* 🪓
*الـمـسـتـكـشـف IV* 🪓
*الـمـسـتـكـشـف V* 🪓
┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
*مـتـدرب I* 🪚
*مـتـدرب II* 🪚
*مـتـدرب III* 🪚
*مـتـدرب IV* 🪚
*مـتـدرب V* 🪚
┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
*مـبـتـدئ I* 🪤
*مـبـتـدئ II* 🪤
*مـبـتـدئ III* 🪤
*مـبـتـدئ IV* 🪤
*مـبـتـدئ V* 🪤
╰━━━━━━━━━━━━━━━━━━━⬣
*GOKU BLACK BOT MD*`.trim()
await conn.sendFile(m.chat, pp, 'ranks.mp4', menu)
}

handler.help = ['rangos']
handler.tags = ['group']
handler.command = /^(rol|rango|roles|rangos|رتبة|رتب|لفلي)$/i
handler.register = true
handler.exp = 50
export default handler

function clockString(ms) {
let h = isNaN(ms) ? '--' : Math.floor(ms / 3600000)
let m = isNaN(ms) ? '--' : Math.floor(ms / 60000) % 60
let s = isNaN(ms) ? '--' : Math.floor(ms / 1000) % 60
return [h, m, s].map((v) => v.toString().padStart(2, 0)).join(':')
}
