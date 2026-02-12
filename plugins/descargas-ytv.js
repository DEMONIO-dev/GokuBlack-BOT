import fetch from 'node-fetch'
import yts from 'yt-search'
import { createRequire } from 'module'
const require = createRequire(import.meta.url)
const { ytmp4 } = require('@hiudyy/ytdl')

const LimitVid = 450 * 1024 * 1024 // 450MB

let handler = async (m, { conn, args, usedPrefix, command }) => {
    let name = await conn.getName(m.sender)

    // التحقق من الرابط أو اسم البحث
    if (!args[0]) {
        return m.reply(`🥊 *يا ${name}، يرجى إدخال رابط اليوتيوب أو اسم الفيديو المراد تحميله!* \n\n*مثال:*\n${usedPrefix + command} https://youtu.be/xxxx`)
    }

    await m.react('⏳')

    // البحث عن الفيديو
    const yt_play = await search(args.join(' '))
    let youtubeLink = ''

    if (args[0].includes('you')) {
        youtubeLink = args[0]
    } else {
        const index = parseInt(args[0]) - 1
        if (index >= 0 && Array.isArray(global.videoList)) {
            const matchingItem = global.videoList.find((item) => item.from === m.sender)
            if (matchingItem && index < matchingItem.urls.length) {
                youtubeLink = matchingItem.urls[index]
            }
        }
    }

    const target = youtubeLink || yt_play?.[0]?.url
    if (!target) {
        await m.react('❌')
        return m.reply(`❌ *عذراً يا ${name}، لم أتمكن من العثور على رابط صالح.*`)
    }

    await m.reply(`🎬 *جاري تجهيز الفيديو يا ${name}... انتظر قليلاً*`)

    try {
        // جلب بيانات الفيديو باستخدام مكتبة hiudyy
        const data = await ytmp4(target)
        const out = typeof data === 'string' ? data : data?.url || data?.result || data?.downloadUrl || data?.dl || data

        const isUrl = typeof out === 'string'
        const size = isUrl ? await getFileSize(out) : 0
        const title = yt_play?.[0]?.title || 'Goku Black Video'

        let caption = `🥊 *GOKU BLACK - YOUTUBE VIDEO* 🥊\n`
        caption += `━━━━━━━━━━━━━━━━━━━━━━\n`
        caption += `✨ *العنوان:* ${title}\n`
        caption += `📁 *الحجم:* ${(size / (1024 * 1024)).toFixed(2)} MB\n`
        caption += `━━━━━━━━━━━━━━━━━━━━━━\n`
        caption += `🚀 *بواسطة GOKU BLACK BOT MD*`

        const messageOptions = {
            fileName: `${title}.mp4`,
            caption,
            mimetype: 'video/mp4'
        }

        if (isUrl) {
            if (size > LimitVid) {
                // إرسال كمستند إذا كان الفيديو كبيراً جداً
                await conn.sendMessage(m.chat, { document: { url: out }, ...messageOptions }, { quoted: m })
            } else {
                // إرسال كفيديو عادي
                await conn.sendMessage(m.chat, { video: { url: out }, ...messageOptions }, { quoted: m })
            }
        } else {
            await conn.sendMessage(m.chat, { video: out, ...messageOptions }, { quoted: m })
        }
        
        await m.react('✅')

    } catch (e) {
        console.log(`❌ Error @hiudyy/ytdl: ${e?.message || e}`)
        await m.react('❌')
        m.reply(`❌ *عذراً يا ${name}، حدث خطأ أثناء تحميل الفيديو. حاول مرة أخرى.*`)
    }
}

handler.help = ['ytmp4']
handler.tags = ['downloader']
handler.command = /^(video|fgmp4|dlmp4|getvid|ytv|ytmp4|فيديو)$/i
handler.register = true

export default handler

async function search(query, options = {}) {
    const search = await yts.search({ query, hl: 'ar', gl: 'SA', ...options })
    return search.videos
}

async function getFileSize(url) {
    try {
        const res = await fetch(url, { method: 'HEAD' })
        return parseInt(res.headers.get('content-length') || 0)
    } catch { return 0 }
}
