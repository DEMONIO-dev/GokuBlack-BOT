let handler = (m) => m
handler.before = async function (m, {conn}) {
// التأكد أن الرسائل في الخاص فقط لأن الدردشة المجهولة لا تعمل في المجموعات
if (!m.chat.endsWith('@s.whatsapp.net')) return !0

this.anonymous = this.anonymous ? this.anonymous : {}

// البحث عن الغرفة التي يتواجد فيها المستخدم حالياً بشرط أن تكون الحالة "دردشة مستمرة"
let room = Object.values(this.anonymous).find((room) => [room.a, room.b].includes(m.sender) && room.state === 'CHATTING')

if (room) {
// منع نظام النقل من إرسال الأوامر للطرف الآخر (تعديل DEMONIO لدعم العربية)
if (/^.*(next|leave|start|ابدأ|غادر|تخطى|تخطي)/i.test(m.text)) return

// تحديد من هو الطرف الآخر في الدردشة
let other = [room.a, room.b].find((user) => user !== m.sender)

// نقل الرسالة (نص، صورة، ملصق، إلخ) للطرف الآخر دون كشف الهوية
await m.copyNForward(other, true)
}

return !0
}

export default handler

