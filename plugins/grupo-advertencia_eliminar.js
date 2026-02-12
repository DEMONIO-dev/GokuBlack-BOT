let handler = async (m, {conn, text, command, usedPrefix}) => {
// التحقق من تفعيل نظام الحماية
let lenGB = `استخدم: ${usedPrefix}on antitoxicos لتفعيل النظام`
if (!db.data.chats[m.chat].antitoxic && m.isGroup) 
return conn.reply(m.chat, `🌑 *تنبيه:* نظام مكافحة التجاوزات معطل.\n${lenGB}`, m)

let who
if (m.isGroup) who = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : text
else who = m.chat

let name = await conn.getName(m.sender)
let user = global.db.data.users[who]

if (!who) return conn.reply(m.chat, `🌑 *خطأ في الاستهداف:*\nمن هو الفاني الذي تريد منحه العفو؟\nمثال: ${usedPrefix + command} @المستخدم`, m)

try {
// تقليل التحذير (شرط ألا يقل عن صفر)
if (user.warn > 0) {
    user.warn -= 1
} else {
    return m.reply(`🌑 *تنبيه:* هذا المستخدم نقي بالفعل، ليس لديه أي خطايا (تحذيرات) لمسحها.`)
}

await m.reply(
`✨ *عفو من إمبراطور الجحيم* ✨

♻️ *المستفيد:* @${who.split`@`[0]}
📜 *القرار:* لقد قرر غوكو بلاك منحك فرصة أخرى لتصحيح مسارك.

📉 *السجل السابق:* [ ${user.warn + 1} / 4 ]
📉 *السجل الحالي:* [ ${user.warn} / 4 ]

*GOKU BLACK BOT MD*`,
null,
{mentions: [who]}
)

} catch (e) {
await conn.reply(m.chat, `❌ حدث خطأ أثناء تنفيذ العفو.`, m)
console.log(e)
}
}

handler.help = ['unwarn <@user>']
handler.tags = ['admin']
// الأوامر التي تستجيب لها الوظيفة بالعربي والإنجليزي
handler.command = /^(delwarn|unwarn|quitarwarn|إزالة_تحذير|حذف_انذار|عفو)$/i
handler.group = true
handler.admin = true
handler.botAdmin = true

export default handler
