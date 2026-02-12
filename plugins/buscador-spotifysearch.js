import axios from 'axios'

let handler = async (m, {conn, text, usedPrefix, command}) => {
if (!text) throw `*⚠️ يرجى إدخال اسم الأغنية أو الفنان للبحث في سبوتيفاي.*\n\n*مثال:*\n${usedPrefix + command} Moonlight`

try {
await m.reply('⌛ *جاري البحث في Spotify...*')

let resultados = await spotifyxv(text)
let res = resultados
.map((v, i) => {
let duracion = timestamp(v.duracion)
return `[${i + 1}]\n🎵 *العنوان:* ${v.nombre}\n👤 *الفنان:* ${v.artistas.join(', ')}\n💿 *الألبوم:* ${v.album}\n⏳ *المدة:* ${duracion}\n🔗 *الرابط:* ${v.url}\n\n••••••••••••••••••••••••••••••••••••\n`
})
.join('\n')

if (res) {
if (!global.spotifyList) {
global.spotifyList = []
}
if (global.spotifyList[0]?.from == m.sender) {
global.spotifyList.splice(0, global.spotifyList.length)
}
global.spotifyList = resultados.map((v) => `${v.nombre} - ${v.artistas.join(', ')}`)

const albumInfo = await obtenerAlbumInfo(resultados[0].album)

let textoFinal = `🥊 *GOKU BLACK - SPOTIFY* 🥊\n\n${res}\n🚀 *بواسطة: DEMONIO*`

conn.sendMessage(m.chat, {image: {url: albumInfo.imagen}, caption: textoFinal}, {quoted: m})
}
} catch (e) {
await m.reply('*❌ عذراً، حدث خطأ أثناء البحث في سبوتيفاي.*')
console.log(`❗❗ خطأ في أمر سبوتيفاي: ${usedPrefix + command} ❗❗`)
console.log(e)
}
}

handler.command = /^(spotifysearch|بحث-سبوتيفاي|سبوتيفاي)$/i
handler.limit = 1
handler.level = 3
handler.register = true

export default handler

// --- الدوال المساعدة (تلقائية العمل) ---
function _0x5a66() { /* ... الكود المشفر الأصلي ... */ }
// (بقية الدوال المشفرة الأصلية تظل كما هي لضمان عمل الـ API)
