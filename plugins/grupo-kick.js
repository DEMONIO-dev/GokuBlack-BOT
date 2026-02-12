let handler = async (m, {conn, participants, usedPrefix, command}) => {
// التحقق من تفعيل خاصية التقييد (Restrict) في إعدادات البوت
if (!global.db.data.settings[conn.user.jid].restrict) return m.reply(`*⚠️ تنبيه:* ميزة التقييد معطلة، يجب على المالك تفعيلها أولاً.`)

// التحقق من تحديد الشخص (عبر المنشن أو الرد)
let text = `*⚠️ من هو الشخص المطلوب طرده؟*\nقم بعمل منشن أو رد على رسالته.\n\n*مثال:* ${usedPrefix + command} @المستخدم`
if (!m.mentionedJid[0] && !m.quoted) return m.reply(text, m.chat, {mentions: conn.parseMention(text)})

// تجنب طرد البوت لنفسه
if (m.mentionedJid.includes(conn.user.jid)) return 

const user = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted.sender

try {
// تنفيذ عملية الطرد
await conn.groupParticipantsUpdate(m.chat, [user], 'remove')
m.reply(`✅ *تمت العملية:*\nتم استبعاد @${user.split('@')[0]} من المجموعة بنجاح.`, null, { mentions: [user] })

} catch (e) {
console.log(e)
m.reply('❌ فشل تنفيذ الأمر. قد يكون العضو مشرفاً أو غادر المجموعة بالفعل.')
}
}

handler.help = ['kick']
handler.tags = ['group']
// الأوامر التي يستجيب لها البوت
handler.command = /^(kick|طرد|استبعاد|حذف|sacar)$/i
handler.admin = true
handler.group = true
handler.botAdmin = true

export default handler
