import { existsSync, promises as fs, readdirSync, rmSync, unlinkSync } from 'fs'
import path from 'path'

const handler = async (m, {conn, usedPrefix}) => {
const chatId = m.isGroup ? m.chat : m.sender
const uniqid = chatId.split('@')[0]
const sessionPath = './GataBotSession/' // تأكد أن هذا المسار يطابق مجلد الجلسة في بوتك

try {
const files = await fs.readdir(sessionPath)
let filesDeleted = 0

for (const file of files) {
if (file.includes(uniqid)) {
await fs.unlink(path.join(sessionPath, file))
filesDeleted++
}
}

if (filesDeleted === 0) {
await conn.sendMessage(m.chat, {text: `🌑 *لم يتم العثور على ملفات مؤقتة خاصة بهذا الشات.*`}, {quoted: m})
} else {
await conn.sendMessage(m.chat, {text: `🥊 *تم بنجاح حذف ${filesDeleted} ملف من ملفات الجلسة المؤقتة.*`}, {quoted: m})
}

} catch (err) {
console.error(`خطأ في حذف الملفات:`, err)
await conn.sendMessage(m.chat, {text: `❌ *عذراً ديمونيو، حدث خطأ أثناء محاولة حذف ملفات الجلسة.*`}, {quoted: m})
}

// رسالة إرشادية للمستخدم بعد التنظيف
await conn.sendMessage(
m.chat,
{
text: `🌑 *أهلاً، تم تنظيف الشات بنجاح!*\n\nإذا كان البوت لا يزال لا يستجيب لأوامرك، يرجى إرسال بعض الرسائل السريعة (سبام بسيط) لتنشيط الاتصال.\n\n*مثال:*\n${usedPrefix}s\n${usedPrefix}s\n${usedPrefix}s`
},
{quoted: m}
)
}

handler.help = ['deletebot']
handler.tags = ['jadibot']
// أوامر التشغيل: حذف_الجلسة، تنظيف، ds
handler.command = /^(msgespera|ds|حذف_الجلسة|تنظيف)$/i

export default handler
