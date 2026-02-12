import axios from 'axios'
import fetch from 'node-fetch'
import cheerio from 'cheerio'

const handler = async (m, {conn, text, usedPrefix, command}) => {
if (!text) throw `*⚠️ ماذا تريد أن تبحث عنه في ويكيبيديا؟*\n\n*مثال:*\n${usedPrefix + command} غوكو`

try {
await m.reply('⌛ *جاري البحث في ويكيبيديا العربية...*')

let res = await wikipedia(text)

// هنا التعديل الذي طلبته للتحكم في الصورة والرابط والوصف الذي يظهر مع الرسالة
await conn.reply(m.chat, `🔍 *نتائج ويكيبيديا لـ:* ${text}\n\n` + res.result.isi, m, {
contextInfo: {
externalAdReply: {
mediaUrl: null,
mediaType: 1,
description: 'تطوير: DEMONIO',
title: 'GOKU BLACK BOT MD | WIKIPEDIA', // عنوان المعاينة
body: 'أقوى بوت واتساب عربي 🥊', // نص صغير تحت العنوان
previewType: 0,
thumbnail: await (await fetch(res.result.thumb)).buffer(), // صورة المقال من ويكيبيديا
sourceUrl: 'https://github.com/DEMONIO' // ضع رابط قناتك أو حسابك هنا
}
}
})

} catch (e) {
await m.reply('*❌ عذراً، لم يتم العثور على معلومات حول هذا الموضوع.*')
console.log(e)
}
}

handler.help = ['wikipedia'].map((v) => v + ' <البحث>')
handler.tags = ['internet']
handler.command = /^(wiki|wikipedia|ويكي|ويكيبيديا)$/i
handler.level = 3
handler.limit = 1
handler.register = true

export default handler

// دالة جلب المعلومات من ويكيبيديا العربية
async function wikipedia(querry) {
try {
// تم تغيير النطاق من es (إسباني) إلى ar (عربي)
const link = await axios.get(`https://ar.wikipedia.org/wiki/${encodeURIComponent(querry)}`)
const $ = cheerio.load(link.data)
const judul = $('#firstHeading').text().trim()
const thumb = $('#mw-content-text img').attr('src') || '//i.ibb.co/nzqPBpC/http-error-404-not-found.png'

const isi = []
$('#mw-content-text > div.mw-parser-output p').each(function (rayy, Ra) {
const penjelasan = $(Ra).text().trim()
if (penjelasan.length > 10) isi.push(penjelasan)
})

return {
status: link.status,
result: {
judul: judul,
thumb: 'https:' + thumb,
isi: isi[0] || 'لم يتم العثور على نص توضيحي.'
}
}
} catch (err) {
return { status: 404, result: { isi: 'خطأ في البحث.' } }
}
}
