let handler = async (m, {conn, command}) => {
let media = gataVidMenu
let str = `🌑 *مرحباً بك في مجتمع غوكو بلاك الرسمي* 🌑
💞 *WELCOME TO THE GOKU BLACK OFFICIAL GROUPS*

┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
✨ أدعوك للانضمام إلى قنواتنا ومجموعاتنا الرسمية. استمتع بوقتك وتفاعل معنا في عالم غوكو بلاك. 🥊

💫 I invite you to join the GOKU BLACK Community. Have a good time and interact with us. 😼
┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
𓃠 *إصدار البوت:* ${vs}
➥ 𝐆𝐎𝐊𝐔 𝐁𝐋𝐀𝐂𝐊 𝐁𝐎𝐓 𝐌𝐃
┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈

📢 *تابع المستجدات والأخبار:*
🐈 *${canal1}* ━━━━━━━━━━━━━━
🛠️ *الدعم والمساعدة:*
🐈 𝐒𝐨𝐩𝐨𝐫𝐭𝐞 𝐆𝐚𝐭𝐚𝐁𝐨𝐭
*${soporteGB}*

━━━━━━━━━━━━━━
👥 *المجموعات الرسمية:*
🐈 𝐆𝐫𝐮𝐩𝐨 𝐎𝐟𝐢𝐜𝐢𝐚𝐥 𝟏
*${grupo1}*

🐈 𝐆𝐫𝐮𝐩𝐨 𝐎𝐟𝐢𝐜𝐢𝐚𝐥 𝟐
*${grupo2}*

━━━━━━━━━━━━━━
🌟 *التعاون الشركاء:*
🐈 𝐆𝐚𝐭𝐚𝐁𝐨𝐭 × 𝐋𝐨𝐥𝐢𝐁𝐨𝐭-𝐌𝐃
*${grupo_collab1}*

🐈 𝐆𝐚𝐭𝐚𝐁𝐨𝐭 × 𝐂𝐮𝐫𝐢𝐨𝐬𝐢𝐭𝐲𝐁𝐨𝐭
*${grupo_collab2}*

🐈 𝐆𝐚𝐭𝐚𝐁𝐨𝐭 × 𝐇𝐚𝐝𝐞𝐬𝐁𝐨𝐭
*${grupo_collab3}*

🐈 𝐆𝐚𝐭𝐚𝐁𝐨𝐭 × 𝐦𝐢𝐤𝐮𝐛𝐨𝐭
*${grupo_collab4}*

━━━━━━━━━━━━━━
*يرجى الالتزام بالاحترام وعدم الدخول بأرقام بوتات أخرى.*
*Please, do not enter with Bot numbers, and maintain respect.*`

await conn.sendButton(
m.chat,
str,
`𝐃𝐄𝐌𝐎𝐍𝐈𝐎 - 𝐀𝐒𝐈𝐒𝐓𝐄𝐍𝐂𝐈𝐀\n${asistencia}\n\n` + wm,
media,
[
['✅ الحسابات الرسمية', '.cuentasgb'],
['🎁 دعم المطور', '.donar'],
['☘️ القائمة الرئيسية', '/menu']
],
null,
[['🌑 قناة المطور', `${md}`]],
fkontak
)
}

handler.help = ['grupos']
handler.tags = ['main']
// أوامر التشغيل: الروابط، المجموعات، لينك، قنوات
handler.command = /^linkgc|grupos|gruposgatabot|الروابط|المجموعات|لينك|قنوات|groupofc|gruposgb|grupogb|groupgb$/i
handler.exp = 33

export default handler
