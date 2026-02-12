let handler = async (m, {conn, text, command, usedPrefix}) => {
// التحقق من تفعيل نظام الحماية من السموم (Anti-Toxic)
let lenGB = `استخدم: ${usedPrefix}on antitoxicos لتفعيل النظام`
if (!db.data.chats[m.chat].antitoxic && m.isGroup) return conn.reply(m.chat, `🌑 *تنبيه:* نظام مكافحة التجاوزات معطل حالياً.\n${lenGB}`, m)

let who
if (m.isGroup) who = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : text
else who = m.chat

if (!who) return conn.reply(m.chat, `🌑 *خطأ في الاستهداف:*\nمن هو الفاني الذي تريد تحذيره؟\nمثال: ${usedPrefix + command} @المستخدم [السبب]`, m)

let name = await conn.getName(m.sender)
let user = global.db.data.users[who]
let txt = text.replace('@' + who.split`@`[0], '').trim()

// التحقق من وجود سبب للتحذير
if (!txt) return conn.reply(m.chat, `🌑 *تنبيه:* لا يمكنك إصدار حكم بدون ذكر الخطيئة (السبب).\nمثال: ${usedPrefix + command} @المستخدم تجاوز قوانين الجحيم`, m)

try {
user.warn += 1
await m.reply(
`🔥 *حكم من إمبراطور الجحيم* 🔥

👤 *المستهدف:* @${who.split`@`[0]}
⚖️ *الخطيئة:* ${txt}

⚠️ *مستوى التحذير:* [ ${user.warn} / 4 ]
📜 *ملاحظة:* عند الوصول للتحذير الرابع، سيتم محوك من هذا العالم فوراً.

*GOKU BLACK BOT MD*`,
null,
{mentions: [who]}
)

// نظام الإبادة (الطرد) عند الوصول لـ 4 تحذيرات
if (user.warn >= 4) {
user.warn = 0
user.banned = true
await m.reply(`💀 *نفذ الصبر!* @${who.split`@`[0]} لقد تجاوزت حدودك، والآن حان وقت التطهير. وداعاً!`, false, {mentions: [who]})
await conn.groupParticipantsUpdate(m.chat, [who], 'remove') 
}

return !1
} catch (e) {
await conn.reply(m.chat, `❌ حدث خطأ في تنفيذ العقوبة.`, m)
console.log(e)
}
}

handler.help = ['warn <@user>']
handler.tags = ['admin']
handler.command = /^(advertir|advertencia|warn|warning|انذار|إنذار|تحذير)$/i
handler.group = true
handler.admin = true
handler.botAdmin = true

export default handler
