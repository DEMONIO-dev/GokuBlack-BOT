let media = 'https://qu.ax/NqZN.mp4'
let handler = async (m, {conn, command}) => {
let fkontak = {
key: {participants: '0@s.whatsapp.net', remoteJid: 'status@broadcast', fromMe: false, id: 'GokuBlack'},
message: {
contactMessage: {
vcard: `BEGIN:VCARD\nVERSION:3.0\nN:Sy;Bot;;;\nFN:y\nitem1.TEL;waid=${m.sender.split('@')[0]}:${m.sender.split('@')[0]}\nitem1.X-ABLabel:Ponsel\nEND:VCARD`
}
},
participant: '0@s.whatsapp.net'
}

let str = `🌑 *مرحباً بك في الحسابات الرسمية لنظام غوكو بلاك* 🌑
✨ *WELCOME TO GOKU BLACK OFFICIAL ACCOUNTS*

┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
🔥 *GOKU BLACK BOT MD*
*المالك: 𝐃𝐄𝐌𝐎𝐍𝐈𝐎 🌑🔥*
┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
✅ *GITHUB - المستودع*
*${md}*
┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
✅ *INSTAGRAM - الدعم الفني*
*${ig}*
┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
✅ *YOUTUBE - القناة الرسمية*
*${yt}*
┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
✅ *FACEBOOK - الصفحة*
*${fb}*
┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈

*إذا كان لديك أي استفسار أو اقتراح، لا تتردد في مراسلتنا عبر إنستغرام.*
*If you have any questions, feel free to contact us on Instagram.*`

await conn.sendButton(
m.chat,
str,
wm,
media,
[
['🔰 المجموعات الرسمية', '.grupos'],
['💗 المطور (𝐃𝐄𝐌𝐎𝐍𝐈𝐎)', '#owner'],
['☘️ القائمة الرئيسية', '/menu']
],
null,
[['🌑 قناة البوت', 'https://whatsapp.com/channel/your-link']], // ضع رابط قناتك هنا
fkontak
)
}

handler.command = /^cuentasoficiales|حسابات_المطور|حسابات|الحسابات|accounts|account$/i
handler.exp = 35

export default handler
