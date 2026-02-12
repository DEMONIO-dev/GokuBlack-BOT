import { createHash } from 'crypto'

let handler = async function (m, {conn, text, usedPrefix}) {
// إنشاء رقم تسلسلي فريد بناءً على رقم المستخدم
let sn = createHash('md5').update(m.sender).digest('hex').slice(0, 6)

// إرسال الرقم التسلسلي في رسالة وهمية (Fake Reply) لزيادة الأمان والجمالية
await conn.fakeReply(m.chat, sn, '0@s.whatsapp.net', '⬇️ *هذا هو الرقم التسلسلي الخاص بك* ⬇️', 'status@broadcast')
}

handler.help = ['myns']
handler.tags = ['xp']
handler.command = /^(myns|ceksn|سيريالي|رقمي)$/i
handler.register = true

export default handler
