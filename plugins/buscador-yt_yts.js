import yts from 'yt-search'

let handler = async (m, {conn, usedPrefix, text, args, command}) => {
    // إذا لم يكتب المستخدم شيئاً للبحث عنه
    if (!text) throw `*⚠️ ماذا تريد أن تبحث عنه في يوتيوب؟*\n\n*مثال:*\n${usedPrefix + command} سورة البقرة\n${usedPrefix + command} Goku Black Edit`

    try {
        m.react('🔍')
        let result = await yts(text)
        let ytres = result.videos
        
        // التحقق من وجود نتائج
        if (!ytres.length) throw '*❌ عذراً، لم يتم العثور على نتائج لهذا البحث.*'

        // نص الرسالة الأساسي
        let texto = `🥊 *GOKU BLACK - YOUTUBE SEARCH* 🥊\n\n`
        texto += `🔎 *نتائج البحث عن:* ${text}\n`
        texto += `───────────────\n\n`

        // عرض أول 15 نتيجة بشكل مرتب
        for (let i = 0; i < Math.min(15, ytres.length); i++) { 
            let v = ytres[i]
            texto += `[${i + 1}] 🎥 *${v.title}*\n`
            texto += `📅 *منذ:* ${v.ago}\n`
            texto += `👀 *المشاهدات:* ${v.views}\n`
            texto += `⏰ *المدة:* ${v.timestamp}\n`
            texto += `📎 *الرابط:* ${v.url}\n`
            texto += `───────────────\n`
        }

        texto += `\n🚀 *بواسطة: DEMONIO*`

        // إرسال النتيجة مع صورة المعاينة (AdReply) التي طلبتها
        await conn.reply(m.chat, texto, m, {
            contextInfo: {
                externalAdReply: {
                    mediaUrl: null,
                    mediaType: 1,
                    description: 'تطوير: DEMONIO',
                    title: 'GOKU BLACK BOT MD - YouTube', 
                    body: 'أفضل نظام بحث وتحميل 🥊', 
                    previewType: 0,
                    thumbnail: await (await fetch(ytres[0].image)).buffer(), // صورة أول فيديو في البحث
                    sourceUrl: 'https://youtube.com/@DEMONIO' // ضع رابط قناتك هنا يا بطل
                }
            }
        })

    } catch (e) {
        console.log(e)
        throw `*❌ حدث خطأ أثناء البحث، يرجى المحاولة لاحقاً.*`
    }
}

handler.help = ['playlist']
handler.tags = ['dl']
handler.command = /^playlist|ytbuscar|yts(earch)?|بحث|يوتيوب$/i
handler.limit = 1
handler.level = 3
handler.register = true

export default handler
