import { createHash } from 'crypto'
import PhoneNumber from 'awesome-phonenumber'
import fetch from 'node-fetch'

let handler = async (m, {conn, usedPrefix}) => {
let pp = 'https://telegra.ph/file/d8ef67ebf82d35afc66c3.jpg'
let user = global.db.data.users[m.sender]
let who = m.mentionedJid && m.mentionedJid[0] ? m.mentionedJid[0] : m.fromMe ? conn.user.jid : m.sender

try {
    pp = await conn.profilePictureUrl(who, 'image')
} catch (e) {
} finally {
    let { name, limit, lastclaim, registered, regTime, age, miestado } = global.db.data.users[who]
    let username = conn.getName(who)
    let prem = global.prems.includes(who.split`@`[0]) || global.db.data.users[who].premium
    let sn = createHash('md5').update(who).digest('hex').slice(0, 6)
    
    let str = `╭━━━〔 *الـمـلـف الـشـخـصـي* 〕━━━⬣
┃ 👤 *الاسـم:* ${username} ${registered === true ? '✅' : ''}
┃ 🏷️ *الـحـالـة:* ${miestado ? miestado : 'لا توجد حالة'}
┃┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
┃ 📱 *الـرقـم:* ${PhoneNumber('+' + who.replace('@s.whatsapp.net', '')).getNumber('international')}
┃ 🔗 *الـرابط:* wa.me/${who.split`@`[0]}
${registered ? '┃ 🎂 *الـعـمـر:* ' + age + ' سنة' : ''}
┃┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
┃ 💎 *الألـمـاس:* ${limit} اسـتـخـدام
┃ 🏅 *الـتـسـجـيـل:* ${registered ? '✅ مـسـجـل' : '❎ غـيـر مـسـجـل'}
┃ 🎟️ *الـمـمـيـز:* ${prem ? '✅ مـشـتـرك' : '❎ غـيـر مـشـتـرك'}
┃┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
┃ 🔑 *الـرقـم الـتـسـلـسـلـي:*
┃ *${sn}*
╰━━━━━━━━━━━━━━━━━━⬣`.trim()

    conn.sendFile(m.chat, pp, 'profile.jpg', str, m, false, { contextInfo: { mentionedJid: [who] }})
}
}

handler.help = ['profile [@user]']
handler.tags = ['xp']
handler.command = /^perfil|profile|ملفي|بروفايل$/i
handler.register = true

export default handler
