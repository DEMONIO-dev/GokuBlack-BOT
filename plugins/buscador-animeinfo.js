import translate from '@vitalets/google-translate-api'
import { Anime } from '@shineiichijo/marika'
const client = new Anime()

const handler = async (m, {conn, text, command, usedPrefix}) => {
if (!text) return m.reply(`*⚠️ يرجى إدخال اسم الأنمي الذي تريد البحث عنه.*\n\n*مثال:*\n${usedPrefix + command} One Piece`)

try {
// البحث عن الأنمي وجلب أول نتيجة
const anime = await client.searchAnime(text)
const result = anime.data[0]

// ترجمة الخلفية والقصة إلى العربية بدلاً من الإسبانية
const resultes = await translate(`${result.background}`, {to: 'ar', autoCorrect: true})
const resultes2 = await translate(`${result.synopsis}`, {to: 'ar', autoCorrect: true})

const AnimeInfo = `🥊 *GOKU BLACK ANIME SEARCH* 🥊
   
✨ *العنوان:* ${result.title}
📺 *الحلقات:* ${result.episodes}
🎥 *النوع:* ${result.source.toUpperCase()}
📅 *تاريخ العرض:* ${result.aired.from}
🌟 *الشعبية:* ${result.popularity}
❤️ *المفضلات:* ${result.favorites}
⏱️ *المدة:* ${result.duration}
🔞 *التقييم:* ${result.rating}

📝 *قصة الأنمي:* ${resultes2.text}

🔗 *رابط التريلر:* ${result.trailer.url}
🌐 *رابط MyAnimeList:* ${result.url}

🚀 *بواسطة: DEMONIO*`

// إرسال صورة الأنمي مع المعلومات
await conn.sendFile(m.chat, result.images.jpg.image_url, 'anime.jpg', AnimeInfo, m)

} catch (e) {
await m.reply(`*❌ عذراً، لم يتم العثور على نتائج لهذا الأنمي أو حدث خطأ في النظام.*`)
console.log(`❗❗ خطأ في أمر الأنمي: ${usedPrefix + command} ❗❗`)
console.log(e)
}
}

handler.command = /^(anime|animeinfo|انمي)$/i

export default handler
