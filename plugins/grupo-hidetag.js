import { generateWAMessageFromContent } from '@whiskeysockets/baileys'
import * as fs from 'fs'

var handler = async (m, {conn, text, participants, isOwner, isAdmin}) => {
// التحقق من وجود نص أو اقتباس
if (!m.quoted && !text) return conn.reply(m.chat, `🌑 *تنبيه:* أين نداء الإبادة؟ اكتب نصاً أو قم بالرد على رسالة لعمل المنشن.`, m)

try {
let users = participants.map((u) => conn.decodeJid(u.id))
let q = m.quoted ? m.quoted : m || m.text || m.sender
let c = m.quoted ? await m.getQuotedObj() : m.msg || m.text || m.sender
let msg = conn.cMod(
m.chat,
generateWAMessageFromContent(
m.chat,
{[m.quoted ? q.mtype : 'extendedTextMessage']: m.quoted ? c.message[q.mtype] : {text: '' || c}},
{quoted: null, userJid: conn.user.id}
),
text || q.text,
conn.user.jid,
{mentions: users}
)
await conn.relayMessage(m.chat, msg.message, {messageId: msg.key.id})

} catch {
/**
[ نسخة احتياطية في حال فشل الـ Relay ]
**/
let users = participants.map((u) => conn.decodeJid(u.id))
let quoted = m.quoted ? m.quoted : m
let mime = (quoted.msg || quoted).mimetype || ''
let isMedia = /image|video|sticker|audio/.test(mime)
let htextos = `${text ? text : 'GOKU BLACK BOT MD'}`

if (isMedia && quoted.mtype === 'imageMessage') {
var mediax = await quoted.download?.()
conn.sendMessage(m.chat, {image: mediax, mentions: users, caption: htextos}, {quoted: null})
} else if (isMedia && quoted.mtype === 'videoMessage') {
var mediax = await quoted.download?.()
conn.sendMessage(m.chat, {video: mediax, mentions: users, mimetype: 'video/mp4', caption: htextos}, {quoted: null})
} else if (isMedia && quoted.mtype === 'audioMessage') {
var mediax = await quoted.download?.()
conn.sendMessage(m.chat, {audio: mediax, mentions: users, mimetype: 'audio/mp4', fileName: 'Hidetag.mp3'}, {quoted: null})
} else if (isMedia && quoted.mtype === 'stickerMessage') {
var mediax = await quoted.download?.()
conn.sendMessage(m.chat, {sticker: mediax, mentions: users}, {quoted: null})
} else {
// نداء نصي فخم
await conn.sendMessage(m.chat, { text: htextos, mentions: users }, { quoted: null })
}
}
}

handler.command = /^(منشن-مخفي|مخفي|نداء|اعلان|notificar|notify)$/i
handler.group = true
handler.admin = true

export default handler
