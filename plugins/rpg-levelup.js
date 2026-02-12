import { canLevelUp, xpRange } from '../lib/levelling.js'
import { levelup } from '../lib/canvas.js'
import PhoneNumber from 'awesome-phonenumber'
import { promises } from 'fs'
import { join } from 'path'

let handler = async (m, {conn, usedPrefix, command, args, usedPrefix: _p, __dirname, isOwner, text, isAdmin, isROwner}) => {
const {levelling} = '../lib/levelling.js'

let {exp, limit, level, role} = global.db.data.users[m.sender]
let {min, xp, max} = xpRange(level, global.multiplier)

let d = new Date(new Date() + 3600000)
let locale = 'ar' // تم التغيير للعربية
let week = d.toLocaleDateString(locale, {weekday: 'long'})
let date = d.toLocaleDateString(locale, {
day: 'numeric',
month: 'long',
year: 'numeric'
})

let name = conn.getName(m.sender)
let user = global.db.data.users[m.sender]

// إذا لم يكن اللاعب مؤهلاً لرفع المستوى بعد
if (!canLevelUp(user.level, user.exp, global.multiplier)) {
let {min, xp, max} = xpRange(user.level, global.multiplier)
throw `╭━━━[ *📊 المستوى | LEVEL* ]━━━━⬣
┃ *👤 اللاعب:*
┃ ${name}
┃┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
┃ *🆙 المستوى الحالي:* *${user.level}*
┃┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
┃ *🛡️ الرتبة:* ${user.role}
┃┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
┃ *✨ الخبرة (XP):* *${user.exp - min}/${xp}*
╰━━━〔 *𓃠 GOKU BLACK BOT MD* 〕━━━━━⬣

*ينقصك ${max - user.exp} من الـ XP لرفع مستواك القادم!* ⚡
`.trim()
}

// منطق رفع المستوى
let before = user.level * 1
while (canLevelUp(user.level, user.exp, global.multiplier)) user.level++

if (before !== user.level) {
let teks = `عمل رائع! ${conn.getName(m.sender)} مستوى: ${user.level}`
let str = `╭━━━[ *🎊 ارتقاء مستوى جديد* ]━━━━⬣
┃ *🆙 المستوى السابق:* *${before}*
┃┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
┃ *🚀 المستوى الحالي:* *${user.level}*
┃┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
┃ *🛡️ الرتبة الحالية:* ${user.role}
┃┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
┃ *📅 التاريخ:* *${new Date().toLocaleString('ar-EG')}*
╰━━━〔 *𓃠 GOKU BLACK BOT MD* 〕━━━━━⬣

*_كلما تفاعلت أكثر مع البوت، زاد مستواك وقوتك!!_* ⚡
*_حدث رتبتك باستخدام الأمر ${usedPrefix}rol!!_*`.trim()

try {
// محاولة إرسال صورة الارتقاء إذا كان الكانفاس مدعوماً
const img = await levelup(teks, user.level)
conn.sendMessage(
m.chat,
{image: {url: gataImg}, caption: str, mentions: conn.parseMention(str)},
{quoted: m, ephemeralExpiration: 24 * 60 * 100}
)
} catch (e) {
// إذا فشل نظام الصور يرسل رسالة نصية فقط
m.reply(str)
}
}
}

handler.help = ['levelup']
handler.tags = ['xp']
handler.command = ['nivel', 'lvl', 'levelup', 'level', 'مستواي', 'ترقية']
handler.register = true
export default handler

const more = String.fromCharCode(8206)
const readMore = more.repeat(4001)

function clockString(ms) {
let h = isNaN(ms) ? '--' : Math.floor(ms / 3600000)
let m = isNaN(ms) ? '--' : Math.floor(ms / 60000) % 60
let s = isNaN(ms) ? '--' : Math.floor(ms / 1000) % 60
return [h, m, s].map((v) => v.toString().padStart(2, 0)).join(':')
}
