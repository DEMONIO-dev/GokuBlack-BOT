import { xpRange } from '../lib/levelling.js'
import PhoneNumber from 'awesome-phonenumber'
import { promises } from 'fs'
import { join } from 'path'

let handler = async (m, {conn, usedPrefix, command, args, usedPrefix: _p, __dirname, isOwner, text, isAdmin, isROwner}) => {
if (m.fromMe) return

let {exp, limit, level, role} = global.db.data.users[m.sender]
let {money} = global.db.data.users[m.sender]
let _uptime = process.uptime() * 1000
let uptime = clockString(_uptime)

let Terminos = `🌑 *اتفاقية الاستخدام والخصوصية - GOKU BLACK* 🌑

*« إخلاء مسؤولية »*
_كل المعلومات المذكورة هنا ملزمة لكافة مستخدمي البوت، والمطور (𝐃𝐄𝐌𝐎𝐍𝐈𝐎) غير مسؤول عن سوء استخدامك للنظام أو عدم اطلاعك على هذه الشروط._

━━━━━━━━━━━━━━
🛡️ *شروط الخصوصية:*
━━━━━━━━━━━━━━
- نحن نحترم خصوصيتك تماماً؛ كافة الوسائط (صور، فيديوهات، روابط، ملفات صوتية) التي ترسلها للبوت لا يتم مشاركتها مع أي جهة خارجية ولا تُستخدم خارج نطاق عمل البوت.
- في الأرقام الرسمية، يتم مسح الدردشات تلقائياً لضمان أعلى مستوى من الأمان والخصوصية.
- البيانات المخزنة (المستوى، النقاط، الإعدادات) قد تخضع لإعادة التعيين أو التعديل في حالات التحديث لضمان كفاءة النظام.

━━━━━━━━━━━━━━
⚖️ *شروط الاستخدام:*
━━━━━━━━━━━━━━
- باستخدامك لهذا البوت، فأنت تقر بعلمك التام بكافة الوظائف والشروط.
- البوت قد يحتوي على مواد مخصصة للبالغين (+18)؛ نحن غير مسؤولين إذا كنت دون السن القانوني وتستخدم هذه الأوامر.
- يمنع منعاً باتاً تعديل الصور أو الفيديوهات التي تحمل اسم البوت أو المطور ونسبها لنفسك، ويعتبر ذلك انتهاكاً للحقوق.
- عند طلب دخول البوت لمجموعتك، تأكد أن المجموعة لا تحتوي على محتوى كراهية، فيروسات، أو تمييز.

━━━━━━━━━━━━━━
🚫 *قواعد السلوك:*
━━━━━━━━━━━━━━
- يُمنع منعاً باتاً الاتصال أو عمل مكالمات فيديو للبوت؛ القيام بذلك يؤدي للحظر التلقائي.
- يُمنع تكرار الأوامر بشكل مكثف (SPAM) لأن ذلك يسبب ضغطاً على الخادم وقد يعرضك للحظر.
- نحن غير مسؤولين عن استخدامك للبوت في نسخ غير رسمية أو مستودعات (GitHub) لا تتبع للمطور الأساسي.

━━━━━━━━━━━━━━
🔗 *المصادر الرسمية:*
- المستودع الرسمي (GitHub):
*${md}*

📸 *الدعم الفني (Instagram):*
*${ig}*

🎁 *لدعم المطور (Paypal):*
*https://paypal.me/OficialGD*

🌑 *شكراً لثقتك بنظام 𝐆𝐎𝐊𝐔 𝐁𝐋𝐀𝐂𝐊 𝐁𝐎𝐓 𝐌𝐃*`

// إرسال صورة مع النص
let pp = './media/menus/Menu1.jpg'
await conn.sendFile(m.chat, pp, 'terms.jpg', Terminos, m)

}

// تفعيل الكود عند كتابة كلمات مثل: شروط، قوانين، términos
handler.customPrefix = /شروط|قوانين|اتفاقية|الشروط|terms|terminos|términos|privacidad/i
handler.command = new RegExp()
handler.register = true
handler.exp = 70

export default handler

function clockString(ms) {
let h = isNaN(ms) ? '--' : Math.floor(ms / 3600000)
let m = isNaN(ms) ? '--' : Math.floor(ms / 60000) % 60
let s = isNaN(ms) ? '--' : Math.floor(ms / 1000) % 60
return [h, m, s].map((v) => v.toString().padStart(2, 0)).join(':')
}
