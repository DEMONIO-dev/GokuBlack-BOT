let handler = async (m, {conn, command}) => {
// التحقق من وجود رسالة مقتبسة
if (!m.quoted) return m.reply(`⚠️ *تنبيه:* قم بالرد على الرسالة التي تريد ${command === 'تثبيت' || command === 'pin' ? 'تثبيتها' : 'إلغاء تثبيتها'}.`)

try {
let messageKey = {
remoteJid: m.chat, 
fromMe: m.quoted.fromMe, 
id: m.quoted.id, 
participant: m.quoted.sender
}

// أمر التثبيت (Pin)
if (command === 'pin' || command === 'تثبيت' || command === 'fijar') {
await conn.sendMessage(m.chat, {pin: messageKey, type: 1, time: 604800}) // مدة التثبيت أسبوع
m.react('📌')
}

// أمر إلغاء التثبيت (Unpin)
if (command === 'unpin' || command === 'الغاء_التثبيت' || command === 'desfijar') {
await conn.sendMessage(m.chat, {pin: messageKey, type: 2, time: 0})
m.react('✅')
}

// أمر الحفظ (Keep) - لجعل الرسالة لا تختفي في وضع الرسائل ذاتية الاختفاء
if (command === 'حفظ' || command === 'destacar') {
await conn.sendMessage(m.chat, {keep: messageKey, type: 1})
m.react('⭐')
}

// أمر إلغاء الحفظ
if (command === 'الغاء_الحفظ' || command === 'desmarcar') {
await conn.sendMessage(m.chat, {keep: messageKey, type: 2})
m.react('🗑️')
}

} catch (error) {
console.error(error)
m.reply('❌ *خطأ:* تأكد أن البوت مشرف وأن نسخة الواتساب تدعم هذه الميزة.')
}
}

handler.help = ['pin', 'unpin']
handler.tags = ['group']
// إضافة الأوامر بالعربية لسهولة الاستخدام
handler.command = ['pin', 'تثبيت', 'fijar', 'unpin', 'الغاء_التثبيت', 'desfijar', 'حفظ', 'destacar', 'الغاء_الحفظ', 'desmarcar']
handler.admin = true
handler.group = true
handler.botAdmin = true
handler.register = true

export default handler
