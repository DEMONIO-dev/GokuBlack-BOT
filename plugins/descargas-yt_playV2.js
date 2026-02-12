import fetch from 'node-fetch'
import yts from 'yt-search'

const handler = async (m, { command, usedPrefix, conn, args, text }) => {
    let name = await conn.getName(m.sender)

    // التحقق من النص المدخل
    if (!args[0] || !text) throw `🥊 *يا ${name}، يرجى إدخال اسم المقطع!*\n\n*مثال:*\n${usedPrefix + command} سورة الكهف`

    await m.react('🔍')

    try {
        const yt_play = await search(args.join(' '))
        if (!yt_play || yt_play.length === 0) throw 'لم يتم العثور على نتائج.'
        const video = yt_play[0]

        // --- تحميل الصوت (MP3) ---
        if (command === 'play.1' || command === 'audio') {
            await m.reply(`⏳ *جاري تجهيز الصوت يا ${name}... انتظر قليلاً.*`)
            
            try {
                const res = await fetch(`https://api.siputzx.my.id/api/d/ytmp3?url=${video.url}`)
                let { data } = await res.json()
                await conn.sendMessage(m.chat, { audio: { url: data.dl }, mimetype: 'audio/mpeg' }, { quoted: m })
                await m.react('✅')
            } catch {
                try {
                    const ryzenUrl = `https://api.ryzendesu.vip/api/downloader/ytmp3?url=${video.url}`
                    const ryzenResponse = await fetch(ryzenUrl)
                    const ryzenData = await ryzenResponse.json()
                    await conn.sendMessage(m.chat, { audio: { url: ryzenData.url }, mimetype: 'audio/mpeg' }, { quoted: m })
                    await m.react('✅')
                } catch (e) {
                    console.error(e)
                    m.reply(`❌ *فشل تحميل الصوت يا ${name}. جرب لاحقاً.*`)
                }
            }
        }

        // --- تحميل الفيديو (MP4) ---
        if (command === 'play.2' || command === 'video') {
            await m.reply(`⏳ *جاري تجهيز الفيديو يا ${name}... انتظر قليلاً.*`)
            
            try {
                const res = await fetch(`https://api.siputzx.my.id/api/d/ytmp4?url=${video.url}`)
                let { data } = await res.json()
                await conn.sendFile(m.chat, data.dl, 'video.mp4', `🥊 *تم التحميل بواسطة GOKU BLACK*\n🎬 *${video.title}*`, m)
                await m.react('✅')
            } catch {
                try {
                    let d2 = await fetch(`https://exonity.tech/api/ytdlp2-faster?apikey=adminsepuh&url=${video.url}`)
                    let dp = await d2.json()
                    await conn.sendFile(m.chat, dp.result.media.mp4, 'video.mp4', `🥊 *تم التحميل بواسطة GOKU BLACK*\n🎬 *${video.title}*`, m)
                    await m.react('✅')
                } catch (e) {
                    console.error(e)
                    m.reply(`❌ *فشل تحميل الفيديو يا ${name}. جرب لاحقاً.*`)
                }
            }
        }

    } catch (e) {
        console.log(e)
        m.reply(`❌ *حدث خطأ غير متوقع يا ${name}.*`)
    }
}

handler.help = ['play.1', 'play.2']
handler.tags = ['downloader']
handler.command = /^(play\.1|play\.2|audio|video|صوت|فيديو)$/i
handler.limit = 1
handler.register = true

export default handler

async function search(query, options = {}) {
    const search = await yts.search({ query, hl: 'ar', gl: 'SA', ...options })
    return search.videos
}
