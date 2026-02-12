let handler = (m) => m
handler.before = async function (m, {text, args, usedPrefix, command, conn}) {
let user = global.db.data.users[m.sender]

// حالة العودة من الـ AFK
if (user.afk > -1) {
await conn.reply(
m.chat,
`🥊 *أهلاً بعودتك يا بطل!* 🥊
*▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔*
لقد توقفت عن وضع الابتعاد (AFK) 
*👤 المستخدم:* @${m.sender.split('@')[0]}
*⏳ كنت غائباً لمدة:* ${(new Date() - user.afk).toTimeString().split(' ')[0]}`.trim(),
m,
{mentions: [m.sender]}
)
user.afk = -1
user.afkReason = ''
}

// حالة منشنة شخص في وضع الـ AFK
let jids = [...new Set([...(m.mentionedJid || []), ...(m.quoted ? [m.quoted.sender] : [])])]
for (let jid of jids) {
let user = global.db.data.users[jid]
if (!user) continue
let afkTime = user.afk
if (!afkTime || afkTime < 0) continue
let reason = user.afkReason || ''
await conn.reply(
m.chat,
`⚠️ *المستخدم الذي منشنته غير موجود حالياً* ⚠️
*▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔*
😾 *لا تضايقه، إنه في وضع الابتعاد*
*📝 السبب:* ${reason ? reason : 'بدون سبب محدد'}
*⏳ مدة الغياب:* ${(new Date() - user.afk).toTimeString().split(' ')[0]}`.trim(),
m
)
}
return true
}
export default handler
