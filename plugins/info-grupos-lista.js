const handler = async (m, {conn}) => {
let txt = ''
const fkontak = {
key: {participants: '0@s.whatsapp.net', remoteJid: 'status@broadcast', fromMe: false, id: 'GokuBlack'},
message: {
contactMessage: {
vcard: `BEGIN:VCARD\nVERSION:3.0\nN:Sy;Bot;;;\nFN:y\nitem1.TEL;waid=${m.sender.split('@')[0]}:${m.sender.split('@')[0]}\nitem1.X-ABLabel:Ponsel\nEND:VCARD`
}
},
participant: '0@s.whatsapp.net'
}

try {
const groups = Object.entries(conn.chats).filter(([jid, chat]) => jid.endsWith('@g.us') && chat.isChats)
const totalGroups = groups.length

for (let i = 0; i < groups.length; i++) {
const [jid, chat] = groups[i]
const groupMetadata = (conn.chats[jid] || {}).metadata || (await conn.groupMetadata(jid).catch((_) => null)) || {}
const participants = groupMetadata.participants || []
const bot = participants.find((u) => conn.decodeJid(u.id) === conn.user.jid) || {}
const isBotAdmin = bot?.admin || false
const isParticipant = participants.some((u) => conn.decodeJid(u.id) === conn.user.jid)

const participantStatus = isParticipant ? '✅ *متواجد*' : '❌ *غير متواجد*'
const totalParticipants = participants.length

txt += `🌑 *المجموعة ${i + 1}*
✨ *الاسم:* ${await conn.getName(jid)}
📊 *الحالة:* ${participantStatus}
🆔 *ID:* ${jid}
👑 *الأدمن:* ${isBotAdmin ? '✅ نعم' : '❌ لا'}
👥 *الأعضاء:* ${totalParticipants}
🔗 *الرابط:* ${isBotAdmin ? `https://chat.whatsapp.com/${(await conn.groupInviteCode(jid)) || 'خطأ'}` : 'لست أدمن هنا'}\n\n`
}

m.reply(
`🌑 *قائمة مجموعات GOKU BLACK* 🌑
📊 *إجمالي المجموعات:* ${totalGroups}\n\n${txt}`.trim()
)

} catch (e) {
// في حالة حدوث خطأ في جلب البيانات الكاملة، يتم عرض القائمة المبسطة
const groups = Object.entries(conn.chats).filter(([jid, chat]) => jid.endsWith('@g.us') && chat.isChats)
const totalGroups = groups.length
for (let i = 0; i < groups.length; i++) {
const [jid, chat] = groups[i]
txt += `🌑 *المجموعة ${i + 1}*
✨ *الاسم:* ${await conn.getName(jid)}
🆔 *ID:* ${jid}\n\n`
}
m.reply(`🌑 *قائمة المجموعات (مبسطة):* ${totalGroups}\n\n${txt}`.trim())
}
}

handler.help = ['groups', 'grouplist']
handler.tags = ['info']
// أوامر التشغيل بالعربية: مجموعاتي، قائمة_المجموعات، المجموعات
handler.command = /^(groups|grouplist|listadegrupo|مجموعاتي|قائمة_المجموعات|المجموعات|grupolista|listagrupo)$/i
handler.exp = 5
handler.register = true

export default handler
