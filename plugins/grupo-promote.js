let handler = async (m, {conn, usedPrefix, command, text}) => {
let number

// استخراج الرقم من النص أو المنشن
if (isNaN(text) && !text.match(/@/g)) {
} else if (isNaN(text)) {
    number = text.split`@`[1]
} else if (!isNaN(text)) {
    number = text
}

// التحقق من الاستهداف
if (!text && !m.quoted) return m.reply(`*⚠️ من هو العضو المراد ترقيته؟*\nاستخدم: \`${usedPrefix + command} @منشن\` أو قم بالرد على رسالته.`)

if (number && (number.length > 13 || (number.length < 11 && number.length > 0))) {
    return m.reply(`❌ *خطأ:* الرقم المدخل غير صحيح.`)
}

try {
let user
if (text) {
    user = number + '@s.whatsapp.net'
} else if (m.quoted && m.quoted.sender) {
    user = m.quoted.sender
} else if (m.mentionedJid) {
    user = number + '@s.whatsapp.net'
}

if (!user) return m.reply(`⚠️ فشل تحديد العضو.`)

// تنفيذ الترقية
await conn.groupParticipantsUpdate(m.chat, [user], 'promote')
conn.reply(m.chat, `📈 *ترقية جديدة:*\nتم منح الصلاحيات لـ @${user.split`@`[0]}.. أصبح الآن من قادة هذه المجموعة.`, m, { mentions: [user] })

} catch (e) {
    console.log(e)
    m.reply('❌ فشل رفع الرتبة. قد يكون العضو مشرفاً بالفعل أو غادر المجموعة.')
}
}

handler.help = ['promote']
handler.tags = ['group']
// إضافة "ترقية" و "رفع" كأوامر عربية
handler.command = /^(promote|ترقية|رفع|daradmin|darpoder)$/i
handler.group = true
handler.admin = true
handler.botAdmin = true

export default handler
