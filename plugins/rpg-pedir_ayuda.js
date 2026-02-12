let handler = async (m, {isOwner, isAdmin, conn, text, participants, args, command}) => {
// التحقق من أن المستخدم أدمن أو مطور (اختياري، حالياً معطل كما في الكود الأصلي)
// if (!(isAdmin || isOwner)) {
// global.dfail('admin', m, conn)
// throw false
// }

let pesan = args.join` `
let oi = `*ღ الـرسـالـة:* ${pesan ? pesan : 'لا توجد رسالة'}`
let teks = `╭━〔 *🔔 نـداء لـلـمـسـاعـدة 🔔* 〕━⬣\n\n${oi}\n\n`

for (let mem of participants) {
teks += `┃➥ @${mem.id.split('@')[0]}\n`
}

teks += `╰━━━━━━[ *GOKU BLACK BOT MD* ]━━━━━━⬣`

conn.sendMessage(m.chat, {text: teks, mentions: participants.map((a) => a.id)})
}

handler.help = ['pedirayuda <الرسالة>']
handler.tags = ['group']
handler.command = /^(pedirayuda|طلب_مساعدة|منشن_مساعدة)$/i
handler.group = true

export default handler
