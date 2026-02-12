let handler = async (m, {conn, command, usedPrefix}) => {
let pp = gataMenu
let name = await conn.getName(m.sender)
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
let uptime = clockString(_uptime)

// نص الحالة المعرب والمزخرف
let estado = `╭━━━━[ *حالة النظام | STATUS* ]━━━━━⬣
┃🌑 *أهلاً بك:* ${name}
┃┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
┃🥊 *إصدار البوت:*
┃➥ ${vs} (GOKU BLACK MD)
┃┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
┃👤 *المالك والمطور:*
┃ღ 𝐃𝐄𝐌𝐎𝐍𝐈𝐎 🌑🔥
┃┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
┃📱 *للتواصل:*
┃➥ *${ig}*
┃┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
┃⚙️ *الوضع الحالي:*
┃ღ ${global.opts['self'] ? 'وضع خاص (Private)' : 'وضع عام (Public)'}
┃┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
┃⏳ *وقت التشغيل:* ┃➥ ${uptime}
┃👥 *إجمالي المستخدمين:* ┃➥ ${Object.keys(global.db.data.users).length} 
┃🚫 *المجموعات المحظورة:*
┃➥ ${Object.entries(global.db.data.chats).filter((chat) => chat[1].isBanned).length} 
┃❌ *المستخدمين المحظورين:*
┃➥ ${Object.entries(global.db.data.users).filter((user) => user[1].banned).length} 
╰━━━━━━━━━━━━━━━━━━⬣`

await conn.sendFile(m.chat, gataImg, 'status.jpg', estado, fkontak, false, {
contextInfo: {
externalAdReply: {
mediaUrl: null,
mediaType: 1,
description: null,
title: '𝐆𝐎𝐊𝐔 𝐁𝐋𝐀𝐂𝐊 𝐁𝐎𝐓 𝐌𝐃',
body: '✨ نظام إدارة الأكوان - الحالة الحالية',
previewType: 0,
thumbnail: gataImg,
sourceUrl: accountsgb
}
}
})
}

handler.help = ['estado']
handler.tags = ['main']
// أوامر التشغيل: حالة، بوت، وضع، status
handler.command = /^(estado|status|حالة|الحالة|بوت|وضع|stats|botstat(us)?)$/i

export default handler

function clockString(ms) {
let h = isNaN(ms) ? '--' : Math.floor(ms / 3600000)
let m = isNaN(ms) ? '--' : Math.floor(ms / 60000) % 60
let s = isNaN(ms) ? '--' : Math.floor(ms / 1000) % 60
return [h, m, s].map((v) => v.toString().padStart(2, 0)).join(':')
}
