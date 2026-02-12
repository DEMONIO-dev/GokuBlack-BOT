let handler = async (m, {text, args, usedPrefix, command, conn}) => {
let user = global.db.data.users[m.sender]

// التحقق من وجود نص للسبب
if (args.length >= 1) {
text = args.slice(0).join(' ')
} else if (m.quoted && m.quoted.text) {
text = m.quoted.text
} else return m.reply(`*⚠️ يرجى إدخال سبب الغياب.*\n\n*مثال:*\n${usedPrefix + command} سأذهب للدراسة`)

// شرط الحد الأدنى لطول السبب (يمكنك تعديله أو حذفه)
if (text.length < 5) return m.reply(`*❌ السبب قصير جداً، يرجى كتابة سبب أوضح (أكثر من 5 أحرف).*`)

// تسجيل بيانات الغياب
user.afk = +new Date()
user.afkReason = text

await conn.reply(
m.chat,
`🥊 *GOKU BLACK - AFK* 🥊
*▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔*
✅ *تم تفعيل وضع الغياب بنجاح*

*👤 المستخدم:* @${m.sender.split('@')[0]}
*📝 السبب:* ${text}

⚠️ *ملاحظة:* بمجرد أن ترسل رسالة، سيتم إيقاف وضع الغياب تلقائياً.`,
m,
{mentions: [m.sender]}
)
}

handler.command = /^afk$/i
handler.register = true

export default handler
