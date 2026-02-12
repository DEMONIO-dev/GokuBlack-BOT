let handler = async (m, {conn, usedPrefix, command}) => {
try {
// جلب كود الدعوة الخاص بالمجموعة
let res = await conn.groupInviteCode(m.chat)
let link = 'https://chat.whatsapp.com/' + res

// إرسال الرابط مباشرة
await conn.reply(m.chat, `🔗 *رابط المجموعة:*\n${link}`, m)

} catch (e) {
// رسالة الخطأ في حال لم يكن البوت مشرفاً أو حدث خلل
console.log(e)
await conn.reply(m.chat, `❌ *فشل استخراج الرابط:*\nتأكد أن البوت مشرف في المجموعة.`, m)
}
}

handler.help = ['linkgroup']
handler.tags = ['group']
// إضافة "رابط" كأمر عربي مباشر
handler.command = /^(enlace|link|رابط|لينك)$/i
handler.group = true
handler.botAdmin = true

export default handler
