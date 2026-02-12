let handler = async (m, {conn, participants, groupMetadata, args, usedPrefix, text, command}) => {
// التحقق من وجود نص السبب
if (!text) return m.reply(`🌑 *تنبيه من غوكو بلاك:*\nيجب أن تكتب سبب استدعاء القادة.. لا يجرؤ أحد على إزعاجهم بدون سبب!`)

// جلب صورة الجروب أو صورة افتراضية
const pp = (await conn.profilePictureUrl(m.chat, 'image').catch((_) => null)) || './src/admins.jpg'

// تصفية المشرفين
const groupAdmins = participants.filter((p) => p.admin)
const listAdmin = groupAdmins.map((v, i) => `*← ${i + 1}. @${v.id.split('@')[0]}*`).join('\n')
const owner = groupMetadata.owner || groupAdmins.find((p) => p.admin === 'superadmin')?.id || m.chat.split`-`[0] + '@s.whatsapp.net'

let pesan = args.join` `
let oi = `*⚠️ السبب:* _${pesan}_`

// نص الاستدعاء الفخم
let textoA = `*⊱ ──── 《 🌑 》 ──── ⊰*
🔥 *استدعاء قادة الجحيم* 🔥
${oi}
*⊱ ──── 《 ${vs} 》 ──── ⊰*`.trim()

let textoB = `
📜 *قائمة المشرفين:*
${listAdmin}

💀 *GOKU BLACK BOT MD:* "العدالة ستطبق بيد هؤلاء القادة.."
*⊱ ──── 《 🌘 》 ──── ⊰*`.trim()

// إرسال الملف مع المنشن للمشرفين والمالك
await conn.sendFile(m.chat, pp, 'error.jpg', textoA + '\n\n' + textoB, m, false, {mentions: [...groupAdmins.map((v) => v.id), owner]})
}

handler.command = /^(admins|مشرفين|المشرفين|قادة|@admins|dmins)$/i
handler.group = true
export default handler
