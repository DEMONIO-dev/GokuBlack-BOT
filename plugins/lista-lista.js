let handler = async (m, {conn, command, text, usedPrefix}) => {
// إعداد هوية غوكو بلاك في الرسالة
let fkontak = {
key: {participants: '0@s.whatsapp.net', remoteJid: 'status@broadcast', fromMe: false, id: 'GokuBlack'},
message: {
contactMessage: {
vcard: `BEGIN:VCARD\nVERSION:3.0\nN:Sy;GokuBlack;;;\nFN:Goku Black\nitem1.TEL;waid=${m.sender.split('@')[0]}:${m.sender.split('@')[0]}\nitem1.X-ABLabel:Ponsel\nEND:VCARD`
}
},
participant: '0@s.whatsapp.net'
}

const sections = [
{
title: '🌑 🗂️ أنواع القوائم المتوفرة 🌑',
rows: [
{title: '🚫 قائمة المحظورين', rowId: `${usedPrefix}listablock`, description: 'عرض المستخدمين المحظورين من الاتصال بالبوت.'},
{title: '⚠️ قائمة المحذرين', rowId: `${usedPrefix}listadv`, description: 'عرض المستخدمين الذين تلقوا تحذيرات بسبب المخالفات.'},
{title: '📵 المجموعات المحظورة', rowId: `${usedPrefix}chatsbaneados`, description: 'عرض المجموعات التي تم إيقاف البوت فيها.'},
{title: '🚷 المستخدمين المحظورين', rowId: `${usedPrefix}listbanuser`, description: 'عرض الأشخاص الممنوعين من استخدام أوامر البوت.'},
{title: '🎟️ الأعضاء المميزين (VIP)', rowId: `${usedPrefix}listapremium`, description: 'عرض قائمة مستخدمي البريميوم.'},
{title: '💞 قائمة المرتبطين', rowId: `${usedPrefix}listaparejas`, description: 'عرض قائمة المستخدمين المرتبطين (نظام الزواج).'}
]
}
]

const listMessage = {
text: '🌑 *أهلاً بك في نظام سجلات 𝐆𝐎𝐊𝐔 𝐁𝐋𝐀𝐂𝐊*\n\nاختر من القائمة أدناه لعرض السجل المطلوب.',
footer: '𝐃𝐄𝐌𝐎𝐍𝐈𝐎 🌑 𝐆𝐎𝐊𝐔 𝐁𝐋𝐀𝐂𝐊 𝐁𝐎𝐓 𝐌𝐃',
title: `🌑 *القوائم المتنوعة* 📃`,
buttonText: '📑 عـرض الـقـوائـم 📑',
sections
}

await conn.sendMessage(m.chat, listMessage, {quoted: fkontak})
}

handler.help = ['listas']
handler.tags = ['main']
// أوامر التشغيل بالعربية: القوائم، السجلات، listas
handler.command = /^listas|lists?|القوائم|السجلات$/i

export default handler
