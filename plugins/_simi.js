import fetch from 'node-fetch'
let handler = (m) => m

handler.before = async (m) => {
if (m.fromMe) return
let chat = global.db.data.chats[m.chat]

// التحقق مما إذا كان وضع "سيمي" مفعل في الدردشة
if (chat.simi) {
if (/^.*false|disnable|(turn)?off|0/i.test(m.text)) return
if (!m.text) return
let textodem = m.text

// استثناء الأوامر الأساسية لكي لا يتداخل الذكاء الاصطناعي معها
if (
m.text.includes('المنيو') ||
m.text.includes('بوت') ||
m.text.includes('اوامر') ||
m.text.includes('menu') ||
m.text.includes('play') ||
m.text.includes('تيك') ||
m.text.includes('فيس') ||
m.text.includes('ملصق') ||
m.text.includes('sticker') ||
m.text.includes('s') ||
m.text.includes('تحميل') ||
m.text.includes('ping') ||
m.text.includes('sc')
)
return

try {
await conn.sendPresenceUpdate('composing', m.chat)

// المحاولة الأولى باستخدام API SimSimi الخاص بالبوت
let simsimi = await fetch(`${apis}/tools/simi?text=${encodeURIComponent(textodem)}`)
let res = await simsimi.json()

if (res.data.message == 'No s\u00e9 lo qu\u00e9 est\u00e1s diciendo.') throw 'error' 

await m.reply(res.data.message)

} catch {
/* إذا فشل المحرك الأول، يتم استخدام المحرك الثاني (Brainshop) مع ترجمة جوجل للعربية */
try {
// ترجمة نص المستخدم من العربية للإنجليزية ليفهمه المحرك العالمي
let reis = await fetch('https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=en&dt=t&q=' + textodem)
let resu = await reis.json()
let nama = m.pushName || 'User'

// جلب الرد من المحرك العالمي
let api = await fetch('http://api.brainshop.ai/get?bid=153868&key=rcKonOgrUFmn5usX&uid=' + nama + '&msg=' + resu[0][0][0])
let res = await api.json()

// ترجمة الرد من الإنجليزية للعربية
let reis2 = await fetch('https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=ar&dt=t&q=' + res.cnt)
let resu2 = await reis2.json()

await m.reply(resu2[0][0][0])
} catch (e) {
console.error('خطأ في نظام سيمي: ', e)
}
}
return !0
}
return true
}
export default handler
