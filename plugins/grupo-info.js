let handler = async (m, {conn, participants, groupMetadata}) => {
// جلب صورة المجموعة أو صورة افتراضية
const pp = (await conn.profilePictureUrl(m.chat, 'image').catch((_) => null)) || './src/grupos.jpg'

// تصفية المشرفين والمالك
const groupAdmins = participants.filter((p) => p.admin)
const listAdmin = groupAdmins.map((v, i) => `┃ ➥ ${i + 1}. @${v.id.split('@')[0]}`).join('\n')
const owner = groupMetadata.owner || groupAdmins.find((p) => p.admin === 'superadmin')?.id || m.chat.split`-`[0] + '@s.whatsapp.net'

let text = `
*⊱ ──── 《 🌑 》 ──── ⊰*
🔥 *سجل بيانات الجحيم* 🔥

📝 *اسم المجموعة:*
・ ${groupMetadata.subject}

🆔 *آيدي المجموعة:*
・ ${groupMetadata.id}

👥 *عدد الفانين:*
・ ${participants.length} عضو

👑 *إمبراطور المجموعة (المالك):*
・ @${owner.split('@')[0]}

📜 *وصف المقاطعة:*
・ ${groupMetadata.desc?.toString() || 'لا يوجد وصف لهذا العالم..'}

👮‍♂️ *الادمنز:*
${listAdmin}

*🌑 GOKU BLACK BOT MD*
*⊱ ──── 《 🌘 》 ──── ⊰*
`.trim()

// إرسال البيانات مع الصورة والمنشن للمشرفين والمالك
await conn.sendFile(m.chat, pp, 'error.jpg', text, m, false, {mentions: [...groupAdmins.map((v) => v.id), owner]})
}

handler.help = ['infogrup']
handler.tags = ['group']
// تم إضافة "معلومات" كأمر عربي
handler.command = /^(infogrupo|groupinfo|infogc|معلومات|معلومات_الجروب)$/i
handler.group = true

export default handler
