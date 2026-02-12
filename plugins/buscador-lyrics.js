import { find_lyrics } from '@brandond/findthelyrics'
import { getTracks } from '@green-code/music-track-data'
import { googleImage } from '@bochilteam/scraper'
import fetch from 'node-fetch'

const handler = async (m, {conn, text, usedPrefix, command}) => {
const teks = text ? text : m.quoted && m.quoted.text ? m.quoted.text : ''

if (!teks) throw `*⚠️ يرجى إدخال اسم الأغنية.*\n\n*مثال:*\n${usedPrefix + command} Moonlight - XXXTentacion`

try {
await m.reply('⌛ *جاري البحث عن كلمات الأغنية وصورة الألبوم...*')

const result = await getTracks(teks)
const lyrics = await find_lyrics(`${result[0].artist} ${result[0].title}`)
const res = await fetch(`https://some-random-api.com/lyrics?title=${encodeURIComponent(result[0].artist + result[0].title)}`)
const json = await res.json()

let img
try {
img = result[0].album.artwork
} catch {
try {
img = json.thumbnail.genius
} catch {
const bochil = await googleImage(`${result[0].artist} ${result[0].title}`)
img = await bochil.getRandom()
}
}

let textoLyrics = `🥊 *GOKU BLACK - LYRICS* 🥊
   
🎵 *العنوان:* ${result[0].title || ''}
👤 *الفنان:* ${result[0].artist || ''}

📜 *الكلمات:*
${lyrics || 'تعذر إيجاد الكلمات مكتوبة، حاول مع أغنية أخرى.'}

🚀 *بواسطة: DEMONIO*`

// إرسال صورة الألبوم مع الكلمات
await conn.sendFile(m.chat, img, 'lyrics.jpg', textoLyrics, m)

// إرسال عينة صوتية للأغنية إذا كانت متوفرة
if (result[0].preview) {
await conn.sendMessage(
m.chat,
{audio: {url: result[0].preview}, fileName: `${result[0].title}.mp3`, mimetype: 'audio/mp4', ptt: false},
{quoted: m}
)
}

} catch (e) {
console.log(e)
await m.reply('*❌ عذراً، لم يتم العثور على نتائج لهذه الأغنية.*')
}
}

handler.help = ['lirik', 'lyrics'].map((v) => v + ' <اسم الأغنية>')
handler.tags = ['internet']
handler.command = /^(lirik|lyrics|lyric|كلمات|اغنية)$/i
handler.limit = 1

export default handler
