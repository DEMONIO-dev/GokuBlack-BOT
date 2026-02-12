import { xpRange } from '../lib/levelling.js'
import PhoneNumber from 'awesome-phonenumber'
import { promises } from 'fs'
import { join } from 'path'
import fetch from 'node-fetch'

let handler = async (m, {conn, usedPrefix, command, args, isOwner, text, isAdmin}) => {
try {
let {exp, limit, level, role} = global.db.data.users[m.sender]
let {min, xp, max} = xpRange(level, global.multiplier)

// إعدادات الوقت والتاريخ بالعربية
let d = new Date(new Date() + 3600000)
let locale = 'ar'
let week = d.toLocaleDateString(locale, {weekday: 'long'})
let date = d.toLocaleDateString(locale, {day: 'numeric', month: 'long', year: 'numeric'})
let time = d.toLocaleTimeString(locale, {hour: 'numeric', minute: 'numeric', second: 'numeric'})

let _uptime = process.uptime() * 1000
let uptime = clockString(_uptime)
let username = conn.getName(m.sender)

// صورة القائمة (تستخدم المتغير العالمي للبوت)
let pp = gataVidMenu 

let str = `
╭┄〔 *𝐆𝐎𝐊𝐔 𝐁𝐋𝐀𝐂𝐊 𝐌𝐃* 〕┄⊱
┊ 🌑 *أهلاً بك يا:* ${username}
┊დ *اليوم:* ${week}
┊დ *التاريخ:* ${date}
┊დ *وقت التشغيل:* ${uptime}
┊
┊დ *المستوى:* ${level}
┊დ *الرتبة:* ${role}
┊დ *المستخدمين:* ${Object.keys(global.db.data.users).length}
╰┄┄┄┄〔 *𝐃𝐄𝐌𝐎𝐍𝐈𝐎 🌑* 〕┄┄┄┄⊱

*🌑 قـائـمـة الأصـوات والـتـفـاعـلات* 🔊
*ارسل اسم الصوت مباشرة للاستماع:*

∘ _صباح الخير_
∘ _تصبح على خير_
∘ _ضحكة_
∘ _سييييي_
∘ _هلا_
∘ _احبك_
∘ _باك_
∘ _تيت_
∘ _كول_
∘ _باي_
∘ _انمي_
∘ _اوهايو_
∘ _ارارا_
∘ _ياميتي_
∘ _ناني_
∘ _بصل_
∘ _انقلع_
∘ _لا_
∘ _بمووت_
∘ _زعلت_
∘ _فديت_
∘ _يا ورع_

╭════• ೋ•✧๑♡๑✧•ೋ •════╮
             🌑 𝐆𝐎𝐊𝐔 𝐁𝐋𝐀𝐂𝐊 𝐁𝐎𝐓 🌑
         0:45 ━❍──────── -5:20
         ↻     ⊲  Ⅱ  ⊳     ↺
         VOLUMEN: ▁▂▃▄▅▆▇ 100%
╰════• ೋ•✧๑♡๑✧•ೋ •════╯`.trim()

// إرسال القائمة كرسالة نصية مع صورة
await conn.sendFile(m.chat, pp, 'menu.jpg', str, m)

} catch (e) {
console.log(e)
m.reply('❌ *حدث خطأ في عرض قائمة الأصوات*')
}
}

handler.help = ['audios']
handler.tags = ['main']
// أوامر التشغيل بالعربية: اصوات، قائمة_الاصوات، صوت
handler.command = /^(menu2|audios|منيو2|الاصوات|اصوات|صوت|صوتيات)$/i
handler.exp = 60

export default handler

function clockString(ms) {
let h = isNaN(ms) ? '--' : Math.floor(ms / 3600000)
let m = isNaN(ms) ? '--' : Math.floor(ms / 60000) % 60
let s = isNaN(ms) ? '--' : Math.floor(ms / 1000) % 60
return [h, m, s].map((v) => v.toString().padStart(2, 0)).join(':')
}
