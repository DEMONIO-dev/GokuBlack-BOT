import BuscarLetra from '../lib/lyricsgg.js'

let handler = async (m, {conn, usedPrefix, command, text}) => {
let teks = text ? text : m.quoted && m.quoted.text ? m.quoted.text : ''

if (!teks) throw `*⚠️ يرجى إدخال اسم الأغنية التي تبحث عنها.*\n\n*مثال:*\n${usedPrefix + command} Lose Yourself`

try {
await m.reply('⌛ *جاري البحث في كلمات جوجل...*')

let res = await BuscarLetra(teks)
let {titulo, artista, albulm, fecha, Generos, letra} = res

let txt = '🥊 *GOKU BLACK - GOOGLE LYRICS* 🥊\n\n'
txt += `*🎵 العنوان:* ${titulo}\n`
txt += `*👤 الفنان:* ${artista}\n`
txt += `*💿 الألبوم:* ${albulm}\n`
txt += `*🗓️ التاريخ:* ${fecha}\n`
txt += `*🎸 التصنيف:* ${Generos}\n\n`
txt += `*📜 الكلمات:*\n\n${letra}`

m.reply(txt)

} catch (e) {
await m.reply('*❌ عذراً، لم يتم العثور على كلمات لهذه الأغنية في محرك جوجل.*')
console.log(`❗❗ خطأ في أمر بحث الكلمات: ${usedPrefix + command} ❗❗`)
console.log(e)
}
}

handler.help = ['google-lyrics', 'lyricsgoogle']
handler.tags = ['internet']
// إضافة أوامر بالعربية
handler.command = /^(google-lyrics|lyricsgoogle|كلمات-جوجل|كلمات2)$/i
handler.limit = 1
handler.register = true

export default handler
