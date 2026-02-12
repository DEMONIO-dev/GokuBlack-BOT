import { xpRange } from '../lib/levelling.js'
import PhoneNumber from 'awesome-phonenumber'
import { promises } from 'fs'
import { join } from 'path'

let handler = async (m, { conn, usedPrefix, command, args, isOwner, isAdmin }) => {
    let { exp, limit, level, role, money, joincount } = global.db.data.users[m.sender]
    let { min, xp, max } = xpRange(level, global.multiplier)

    let d = new Date(new Date() + 3600000)
    let locale = 'ar' // تحويل اللغة للعربية
    let week = d.toLocaleDateString(locale, { weekday: 'long' })
    let date = d.toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' })
    let dateIslamic = Intl.DateTimeFormat(locale + '-u-ca-islamic', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    }).format(d)
    
    let uptime = process.uptime() * 1000
    let muptime = clockString(uptime)

    let who = m.mentionedJid && m.mentionedJid[0] ? m.mentionedJid[0] : m.fromMe ? conn.user.jid : m.sender
    let username = conn.getName(who)
    let pp = 'https://telegra.ph/file/bb6768e019760933dadc7.jpg' // صورة غوكو بلاك

    let tex = `╭━━〔 *بطاقة الهوية - GOKU BLACK* 〕━━⬣
┃ 👤 *الاسم:* ┃ *${username}*
┃┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
┃ ⚡ *الخبرة | XP:* ┃ ➥ *${exp - min}/${xp}*
┃┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
┃ 🎖️ *المستوى | LEVEL:*
┃ ➥ *${level}*
┃┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
┃ ⚔️ *الرتبة:*
┃ ➥ ${role}
┃┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
┃ 💰 *العملات:*
┃ ➥ *${money.toLocaleString()}*
┃┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
┃ 🪙 *التوكن:*
┃ ➥ *${joincount}*
┃┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
┃ 💎 *الألماس:* ┃ ➥ *${limit}*
┃┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
┃ 📅 *التاريخ:*
┃ ➥ *${week}, ${date}*
┃ 🌙 *الهجري:*
┃ ➥ *${dateIslamic}*
┃┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
┃ 👥 *إجمالي المستخدمين:*
┃ ➥ *${Object.keys(global.db.data.users).length}* ╰━━━━━━〔 *GOKU BLACK BOT MD* 〕━━━━━━⬣`

    await conn.sendMessage(m.chat, { 
        image: { url: pp }, 
        caption: tex,
        contextInfo: {
            mentionedJid: [who],
            externalAdReply: {
                title: `ملف التعريف: ${username}`,
                body: `المستوى الحالي: ${level}`,
                thumbnailUrl: pp,
                sourceUrl: 'https://whatsapp.com/channel/0029VajVvLh65yD79998vA1S',
                mediaType: 1
            }
        }
    }, { quoted: m })
}

handler.help = ['xp']
handler.tags = ['xp']
handler.command = /^(xp|experiencia|level|لفل|خبرة|coins)$/i
handler.exp = 10

export default handler

function clockString(ms) {
    let h = isNaN(ms) ? '--' : Math.floor(ms / 3600000)
    let m = isNaN(ms) ? '--' : Math.floor(ms / 60000) % 60
    let s = isNaN(ms) ? '--' : Math.floor(ms / 1000) % 60
    return [h, m, s].map((v) => v.toString().padStart(2, 0)).join(':')
}
