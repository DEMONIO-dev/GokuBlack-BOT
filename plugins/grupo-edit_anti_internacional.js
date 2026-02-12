let numerosPrefijos, reply

const handler = async (m, {conn, command, text, usedPrefix, isOwner, isROwner, isAdmin}) => {
// التحقق من الصلاحيات (للمالك والمشرفين فقط)
if (!(isOwner || isROwner || isAdmin)) return m.reply('🌑 *تنبيه:* هذا الأمر مخصص لقادة جيش الجحيم فقط.')

if (!text || !/\d/.test(text)) {
m.reply(
`🌑 *رادار غوكو بلاك للأرقام الوهمية* 🌑\n\nقم بكتابة كود الدولة أو الأرقام التي تريد حظرها من الجروب.\n\n*مثال:*\n- *${usedPrefix + command}* +212\n- *${usedPrefix + command}* +1, +44, +92\n\n⚠️ *ملاحظة:* بمجرد ضبط هذه الأرقام، سيقوم **GOKU BLACK BOT MD** بمحو أي فاني يحمل هذا الرقم فور دخوله أو كتابته لأي رسالة.`
)
return
}

// معالجة الأرقام المدخلة
const prefijos = text.split(',').map((p) => p.trim())
numerosPrefijos = prefijos.map((p) => parseInt(p.replace(/\D/g, ''), 10)).filter((v, i, self) => !isNaN(v) && self.indexOf(v) === i)

let chat = global.db.data.chats[m.chat]
if (!chat.sCondition) chat.sCondition = []

if (chat.sCondition.length > 0) {
let txt = `🌑 *تم رصد قائمة أهداف سابقة:*
*الأهداف الحالية:* \`\`\`${chat.sCondition.map((p) => `+${p}`).join(', ')}\`\`\`
*الأهداف الجديدة:* \`\`\`${numerosPrefijos.map((p) => `+${p}`).join(', ')}\`\`\`\n
*قم بالرد على هذه الرسالة برقم الخيار المطلوب:*
\`\`\`[1]\`\`\` ⚔️ *دمج:* إضافة الأهداف الجديدة للقائمة القديمة.
\`\`\`[2]\`\`\` 🔄 *استبدال:* مسح القديم واعتماد الأهداف الجديدة فقط.
\`\`\`[3]\`\`\` 🗑️ *حذف:* مسح جميع الأهداف والعودة للوضع الافتراضي.
\`\`\`[4]\`\`\` ❌ *إلغاء:* تراجع عن العملية.`

reply = (await conn.reply(m.chat, txt, m)).key.id
} else {
chat.sCondition = [...numerosPrefijos]
m.reply(`✅ *تم تفعيل الرادار:* سيتم الآن ملاحقة أي رقم يبدأ بـ: ${numerosPrefijos.map(p => `+${p}`).join(', ')}`)
}
}

handler.before = async function (m, {conn, isOwner, isROwner, isAdmin}) {
let chat = global.db.data.chats[m.chat]
if (!chat.sCondition || !reply || m.quoted?.id !== reply) return

let txt = m.text.toLowerCase()

if (['1', 'دمج'].includes(txt)) {
chat.sCondition = [...new Set([...chat.sCondition, ...numerosPrefijos])]
m.reply(`⚔️ *تم الدمج:* قائمة الإبادة الآن تضم: \`\`\`${chat.sCondition.map(p => `+${p}`).join(', ')}\`\`\``)
reply = null
}

if (['2', 'استبدال'].includes(txt)) {
chat.sCondition = [...numerosPrefijos]
m.reply(`🔄 *تم التحديث:* القائمة الجديدة المعتمدة: \`\`\`${chat.sCondition.map(p => `+${p}`).join(', ')}\`\`\``)
reply = null
}

if (['3', 'حذف'].includes(txt)) {
chat.sCondition = []
m.reply('🗑️ *تطهير:* تم مسح جميع الأرقام المحظورة من الرادار.')
reply = null
}

if (['4', 'إلغاء'].includes(txt)) {
m.reply('🌑 تم إلغاء العملية، لم يتغير شيء.')
reply = null
}
}

handler.command = /^(editarantifake|editarfake|تعديل_الوهمي|رادار)$/i
handler.group = true
handler.admin = true
export default handler
