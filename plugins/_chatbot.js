// تم التعديل بواسطة DEMONIO لـ GOKU BLACK BOT MD

import '../plugins/_content.js'
import { perplexity } from '../lib/chatgpt.js'
import axios from 'axios'

const antiSpam = new Map()
export async function before(m, {conn}) {
if (
m.id.startsWith('NJX-') ||
(m.id.startsWith('BAE5') && m.id.length === 16) ||
(m.id.startsWith('3EB0') && m.id.length === 12) ||
(m.id.startsWith('3EB0') && (m.id.length === 20 || m.id.length === 22)) ||
(m.id.startsWith('B24E') && m.id.length === 20) ||
m.id.startsWith('FizzxyTheGreat-')
)
return

let setting = global.db.data.settings[this.user.jid]
let chat = global.db.data.chats[m.chat]
let name = conn.getName(m.sender)
if (chat.isBanned) return
if (m.fromMe) return

let vn = 'https://qu.ax/Ocxm.mp3'
let bot = `${pickRandom(["*أهلاً! أنا هنا. كيف يمكنني مساعدتك؟ 👉👈*", 'أنا هنا | GOKU BLACK 😼', '*مرحباً، أنا بوت غوكو بلاك، هل تحتاج مساعدة؟ 😸*'])}`.trim()

let txt = `*هل هاتفك بطيء وتحتاج لبوت يعمل 24/7؟* 📱⏳

لدينا الحل الأمثل! 🎉 حافظ على استمرارية البوت الخاص بك دون انقطاع مع خوادمنا. نقدم استضافات مجانية ومدفوعة بأسعار تنافسية للغاية تناسب الجميع. 💸 

🖥️ *متوافق تماماً مع GOKU BLACK BOT MD:* استمتع بأقصى إمكانيات البوت مع سرعة استجابة فائقة. فريق العمل يضمن لك تجربة سلسة وعالية الجودة. ✨

🟢 \`\`\`معلومات الاستضافة\`\`\`

💻 *الموقع:*
https://dash.skyultraplus.com

💥 *مجتمع الواتساب:*
https://chat.whatsapp.com/KGPhTIfgOzZCMNqoc3R7OW

*🟣 ديسكورد:*
https://discord.gg/zvKgtc2RBc

🧡 *قناة الواتساب:*
https://whatsapp.com/channel/0029VabS4KD8KMqeVXXmkG1D

🗣📲 *للتواصل مع المطور:*
• wa.me/message/B3KTM5XN2JMRD1
• https://github.com/DEMONIO

لا تنتظر أكثر وارتقِ ببوتك إلى المستوى التالي! 💪🚀`

if (/^infohost|الاستضافة$/i.test(m.text)) {
await conn.sendMessage(m.chat, {
text: txt,
contextInfo: {
forwardingScore: 9999999,
isForwarded: true,
externalAdReply: {
showAdAttribution: true,
title: '🤖 GOKU BLACK HOST 🤖',
body: 'القوة التي تحتاجها لبوتك!_',
previewType: 'PHOTO',
thumbnailUrl: 'https://cloud.dorratz.com/files/0e620e089bf149565c789c350f4f3347.jpg',
sourceUrl: md
}}}, {quoted: fkontak})
}

if (/^bot|بوت$/i.test(m.text)) {
await conn.reply(m.chat, bot, m, fakeChannel)
await conn.sendPresenceUpdate('recording', m.chat)
await conn.sendFile(m.chat, vn, 'bot.mp3', null, m, true, {type: 'audioMessage', ptt: true})
} 

if (/^اريد بوت|كيف احصل على بوت$/i.test(m.text)) {
return conn.reply(m.chat, `\`⚡ هل تريد بوت لمجموعتك؟ \`

*🐈 لديك عدة خيارات. يمكنك تثبيته بنفسك باتباع خطوات التثبيت:*
* #تثبيت

*🧡 يمكنك الحصول على بوت فرعي (Sub-Bot) عبر:*
* #serbot (مسح رمز QR) 
* #jadibot --code (كود من 8 أرقام)

> 🚀 سيكون البوت نشطاً 24/7 لمجموعتك.

*𝙂𝙧𝙖𝙘𝙞𝙖𝙨 𝙥𝙤𝙧 𝙨𝙪𝙨 𝙥𝙧𝙚𝙛𝙚𝙧𝙚𝙣𝙘𝙞𝙖𝙨 𝙚𝙣 ${gt} 🥊🔥*`, fkontak)
}

if (/^ماهو_البوت|وش البوت$/i.test(m.text)) {
return conn.reply(m.chat, `\`✨ ما هو بوت الواتساب؟ ✨\`

🍃 _البوت هو ذكاء اصطناعي مبرمج يقوم بتنفيذ مهام تلقائية. يمكنك صنع ملصقات، تحميل موسيقى وفيديوهات، إنشاء شعارات، واللعب داخل الدردشة._

🍃 *_لرؤية قائمة الأوامر استخدم:_*
#.المنيو

🥊 *غوكو بلاك بوت* 🥊`, m)
}

if (/^reglas|normas|القوانين|قوانين$/i.test(m.text)) {
conn.reply(m.chat, `*╭┅〘 ⚠️ قوانين البوت ⚠️ 〙*
➽❌ يمنع الاتصال بالبوت
➽❌ يمنع إغراق البوت بالرسائل (Spam)
➽❌ يمنع إضافة البوت للمجموعات دون إذن
➽❌ احترم شروط الاستخدام
➽❌ يمنع سب البوت او اهانتو حتى لأغراض مزحة
➽❌ يمنع اهانة او سب المطور لأي سبب من الاسباب
*╰═┅ৡৢ͜͡✦═╡ 𝙂𝙊𝙆𝙐 𝘽𝙇𝘼𝘾Keyword ╞═┅ৡৢ͜͡✦═╯*`, fkontak, m)
}

return !0
}

function pickRandom(list) {
return list[Math.floor(Math.random() * list.length)]
}
