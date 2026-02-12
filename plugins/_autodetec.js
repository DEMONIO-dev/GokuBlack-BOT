import chalk from 'chalk'
let WAMessageStubType = (await import('@whiskeysockets/baileys')).default
import { existsSync, promises as fs, readdirSync, rmSync, unlinkSync } from 'fs'
import path from 'path'
import './_content.js'

let handler = (m) => m
handler.before = async function (m, {conn, participants, groupMetadata, isBotAdmin}) {
if (!m.messageStubType || !m.isGroup) return
let pp = await conn.profilePictureUrl(m.messageStubParameters[0], 'image').catch((_) => gataMenu)
let img = await (await fetch(`${pp}`)).buffer()
let usuario = `@${m.sender.split`@`[0]}`
let chat = global.db.data.chats[m.chat]
let users = participants.map((u) => conn.decodeJid(u.id))
const groupAdmins = participants.filter((p) => p.admin)
const listAdmin = groupAdmins.map((v, i) => `*» ${i + 1}. @${v.id.split('@')[0]}*`).join('\n')

if (chat.detect && m.messageStubType == 2) {
const uniqid = (m.isGroup ? m.chat : m.sender).split('@')[0]
const sessionPath = './GataBotSession/'
for (const file of await fs.readdir(sessionPath)) {
if (file.includes(uniqid)) {
await fs.unlink(path.join(sessionPath, file))
console.log(
`${chalk.yellow.bold('[ ⚠️ ملف محذوف ]')} ${chalk.greenBright(`'${file}'`)}\n` +
`${chalk.blue('(Session PreKey)')} تم حذفه لتجنب التعليق في الشات`
)
}
}
} else if (chat.detect && m.messageStubType == 21) {
await this.sendMessage(
m.chat,
{text: lenguajeGB['smsAvisoAG']() + mid.smsAutodetec1(usuario, m), mentions: [m.sender], mentions: [...groupAdmins.map((v) => v.id)]},
{quoted: fkontak}
)
} else if (chat.detect && m.messageStubType == 22) {
await this.sendMessage(
m.chat,
{text: lenguajeGB['smsAvisoIIG']() + mid.smsAutodetec2(usuario, groupMetadata), mentions: [m.sender]},
{quoted: fkontak}
)
} else if (chat.detect && m.messageStubType == 23) {
await this.sendMessage(
m.chat,
{text: lenguajeGB['smsAvisoIIG']() + mid.smsAutodetec5(groupMetadata, usuario), mentions: [m.sender]},
{quoted: fkontak}
)
} else if (chat.detect && m.messageStubType == 24) {
await this.sendMessage(m.chat, {text: lenguajeGB['smsAvisoIIG']() + mid.smsAutodetec3(usuario, m), mentions: [m.sender]}, {quoted: fkontak})
} else if (chat.detect && m.messageStubType == 25) {
await this.sendMessage(
m.chat,
{text: lenguajeGB['smsAvisoIIG']() + mid.smsAutodetec4(usuario, m, groupMetadata), mentions: [m.sender]},
{quoted: fkontak}
)
} else if (chat.detect && m.messageStubType == 26) {
await this.sendMessage(m.chat, {text: lenguajeGB['smsAvisoIIG']() + mid.smsAutodetec6(m), mentions: [m.sender]}, {quoted: fkontak})
} else if (chat.welcome && m.messageStubType == 27 && this.user.jid != global.conn.user.jid) {
let subject = groupMetadata.subject
let descs = groupMetadata.desc || 'مرحباً بك في مجموعتنا!'
let userName = `${m.messageStubParameters[0].split`@`[0]}`
// تعريب رسالة الترحيب الافتراضية
let defaultWelcome = `*╭┈⊰* ${subject} *⊰┈ ✦*\n*┊✨ أهلاً بك يا بطل !!*\n┊💖 @${userName}\n┊📄 *يرجى قراءة الوصف!*\n*╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈ ✦*\n${descs}`
let textWel = chat.sWelcome
? chat.sWelcome
.replace(/@user/g, `@${userName}`)
.replace(/@group/g, subject)
.replace(/@desc/g, descs)
: defaultWelcome

await this.sendMessage(
m.chat,
{
text: textWel,
contextInfo: {
forwardingScore: 9999999,
isForwarded: true,
mentionedJid: [m.sender, m.messageStubParameters[0]],
externalAdReply: {
showAdAttribution: true,
renderLargerThumbnail: true,
thumbnailUrl: pp,
title: [wm, '🥊 𝗦𝘂𝗽𝗲𝗿 ' + gt + ' 🥊', '🔥 GOKU BLACK POWER'].getRandom(),
containsAutoReply: true,
mediaType: 1,
sourceUrl: [canal1, md].getRandom()
}
}
},
{quoted: fkontak}
)
} else if (chat.welcome && (m.messageStubType == 28 || m.messageStubType == 32) && this.user.jid != global.conn.user.jid) {
let subject = groupMetadata.subject
let userName = `${m.messageStubParameters[0].split`@`[0]}`
// تعريب رسالة الوداع الافتراضية
let defaultBye = `*╭┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈⊰*\n┊ @${userName}\n┊ *غادر المجموعة، مع السلامة!* 😎\n*╰┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈⊰*`
let textBye = chat.sBye ? chat.sBye.replace(/@user/g, `@${userName}`).replace(/@group/g, subject) : defaultBye
await this.sendMessage(
m.chat,
{
text: textBye,
contextInfo: {
forwardingScore: 9999999,
isForwarded: true,
mentionedJid: [m.sender, m.messageStubParameters[0]],
externalAdReply: {
showAdAttribution: true,
renderLargerThumbnail: true,
thumbnailUrl: pp,
title: [wm, '🥊 𝗦𝘂𝗽𝗲𝗿 ' + gt + ' 🥊', '👋 وداعاً'].getRandom(),
containsAutoReply: true,
mediaType: 1,
sourceUrl: [canal1, md].getRandom()
}
}
},
{quoted: fkontak}
)
} else if (chat.detect && m.messageStubType == 29) {
await this.sendMessage(
m.chat,
{text: mid.smsAutodetec7(m, usuario), mentions: [m.sender, m.messageStubParameters[0], ...groupAdmins.map((v) => v.id)]},
{quoted: fkontak}
)
} else if (chat.detect && m.messageStubType == 30) {
await this.sendMessage(
m.chat,
{text: mid.smsAutodetec8(m, usuario), mentions: [m.sender, m.messageStubParameters[0], ...groupAdmins.map((v) => v.id)]},
{quoted: fkontak}
)
} else if (chat.detect && m.messageStubType == 72) {
await this.sendMessage(m.chat, {text: lenguajeGB['smsAvisoIIG']() + mid.smsAutodetec9(usuario, m), mentions: [m.sender]}, {quoted: fkontak})
} else if (chat.detect && m.messageStubType === 172 && m.messageStubParameters.length > 0) {
const rawUser = m.messageStubParameters[0]
const users = rawUser.split('@')[0]
// أرقام الدول المحظورة تلقائياً
const prefijosProhibidos = ['91', '92', '222', '93', '265', '61', '62', '966', '229', '40', '49', '20', '963', '967', '234', '210']
const usersConPrefijo = users.startsWith('+') ? users : `+${users}`

if (chat.antifake && isBotAdmin) {
if (prefijosProhibidos.some((prefijo) => usersConPrefijo.startsWith(prefijo))) {
try {
await conn.groupRequestParticipantsUpdate(m.chat, [rawUser], 'reject')
console.log(`تم رفض دخول ${usersConPrefijo} تلقائياً بسبب الرقم الوهمي.`)
} catch (error) {
console.error(`خطأ في الرفض:`, error)
}
} else {
try {
await conn.groupRequestParticipantsUpdate(m.chat, [rawUser], 'approve')
} catch (error) {
console.error(`خطأ في القبول:`, error)
}
}
} else {
try {
await conn.groupRequestParticipantsUpdate(m.chat, [rawUser], 'approve')
} catch (error) {
console.error(`خطأ في القبول:`, error)
}
}
return
}
if (chat.detect && m.messageStubType == 123) {
await this.sendMessage(m.chat, {text: lenguajeGB['smsAvisoIIG']() + mid.smsAutodetec10(usuario, m), mentions: [m.sender]}, {quoted: fkontak})
} else {
if (m.messageStubType == 2) return
console.log({messageStubType: m.messageStubType, messageStubParameters: m.messageStubParameters, type: WAMessageStubType[m.messageStubType]})
}
}
export default handler
