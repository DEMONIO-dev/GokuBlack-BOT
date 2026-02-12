let handler = async (m, {conn, usedPrefix, text}) => {
// التأكد من أن الأمر يعمل من البوت الأساسي فقط
if (conn.user.jid !== global.conn.user.jid) throw false

// جلب قائمة البوتات الفرعية النشطة حالياً
let users = [...new Set([...global.conns.filter((conn) => conn.user && conn.state !== 'close').map((conn) => conn.user.jid)])]

if (users.length === 0) return m.reply('🌑 *لا يوجد بوتات فرعية نشطة حالياً لإرسال الإذاعة إليها.*')

let cc = text ? m : m.quoted ? await m.getQuotedObj() : false || m
let teks = text ? text : cc.text

// تنسيق الرسالة بهوية غوكو بلاك
let content = conn.cMod(m.chat, cc, /bc|broadcast/i.test(teks) ? teks : '🌑 *〔 إذاعة إلى البوتات الفرعية 〕* 🌑\n\n' + teks)

for (let id of users) {
await delay(1500) // تأخير بسيط لتجنب الحظر
await conn.copyNForward(id, content, true)
}

// رسالة التأكيد النهائية
conn.reply(
m.chat,
`🌑 *تم إرسال الإذاعة بنجاح إلى ${users.length} بوت فرعي*

${users.map((v) => '🥊 *البوت:* Wa.me/' + v.replace(/[^0-9]/g, '')).join('\n')}

✨ *تمت العملية بنجاح خلال ${users.length * 1.5} ثانية تقريباً.*`.trim(),
m
)
}

handler.help = ['bcbot']
handler.tags = ['owner']
// أوامر التشغيل: اذاعة_للبوتات، bcbot
handler.command = /^(bcbot|اذاعة_للبوتات|إذاعة_للبوتات|بوتات_المنصبة)$/i
handler.owner = true // متاح للمطور DEMONIO فقط

export default handler

const more = String.fromCharCode(8206)
const readMore = more.repeat(4001)

const delay = (time) => new Promise((res) => setTimeout(res, time))
