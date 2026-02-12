import fetch from 'node-fetch'
import yts from 'yt-search'
import { createRequire } from 'module'
const require = createRequire(import.meta.url)
const { ytmp3, ytmp4 } = require('@hiudyy/ytdl')

const LimitAud = 700 * 1024 * 1024 // 700MB
const LimitVid = 450 * 1024 * 1024 // 450MB

async function search(query, options = {}) {
    const s = await yts.search({ query, hl: 'ar', gl: 'SA', ...options })
    return s.videos
}

async function getFileSize(url) {
    try {
        const res = await fetch(url, { method: 'HEAD' })
        return parseInt(res.headers.get('content-length') || 0)
    } catch { return 0 }
}

async function resolveYouTubeTarget(m, args, usedPrefix, command) {
    const query = args.join(' ')
    const yt_play = await search(query)
    let youtubeLink = ''

    if (args[0]?.includes('you')) {
        youtubeLink = args[0]
    } else {
        const index = parseInt(args[0]) - 1
        if (!isNaN(index) && index >= 0) {
            if (Array.isArray(global.videoList) && global.videoList.length > 0) {
                const matchingItem = global.videoList.find((it) => it.from === m.sender)
                if (matchingItem) {
                    if (index < matchingItem.urls.length) youtubeLink = matchingItem.urls[index]
                    else throw `❌ *العدد المتاح هو ${matchingItem.urls.length} فقط*`
                }
            }
        }
    }

    const target = youtubeLink || yt_play?.[0]?.url
    if (!target) throw new Error('لم يتم العثور على رابط صالح.')
    const title = yt_play?.[0]?.title || 'Goku Black Media'
    const thumb = yt_play?.[0]?.thumbnail

    return { target, title, thumb }
}

const handler = async (m, { conn, command, args, text, usedPrefix }) => {
    let name = await conn.getName(m.sender)
    
    if (!args || !args[0]) {
        return m.reply(`🥊 *يا ${name}، يرجى إدخال اسم الفيديو أو الرابط لارساله كمستند!*\n\n*مثال:*\n${usedPrefix + command} https://youtu.be/xxxx`)
    }

    try {
        const isAudioDoc = /^(playaudiodoc|ytmp3doc|playdoc|playdoc2)$/i.test(command)
        const isVideoDoc = /^(playvideodoc|ytmp4doc)$/i.test(command)

        const type = isAudioDoc ? 'صوتي' : 'فيديو'
        
        await m.reply(`⏳ *جاري تجهيز طلبك يا ${name}... سأرسل لك الـ ${type} كملف (Document) قريباً.*`)
        await m.react('📁')

        const { target, title, thumb } = await resolveYouTubeTarget(m, args, usedPrefix, command)

        if (isAudioDoc) {
            try {
                const result = await ytmp3(target)
                await conn.sendMessage(m.chat, {
                    document: typeof result === 'string' ? { url: result } : result,
                    mimetype: 'audio/mpeg',
                    fileName: `${title}.mp3`,
                    contextInfo: {
                        externalAdReply: {
                            title: title,
                            body: 'GOKU BLACK MP3 DOC',
                            thumbnailUrl: thumb,
                            mediaType: 1,
                            renderLargerThumbnail: true
                        }
                    }
                }, { quoted: m })
                await m.react('✅')
                return
            } catch (e) { throw e }
        }

        if (isVideoDoc) {
            try {
                const data = await ytmp4(target)
                const out = typeof data === 'string' ? data : data?.url || data?.result || data?.downloadUrl || data?.dl || data

                let caption = `🥊 *GOKU BLACK - DOC DL* 🥊\n`
                caption += `━━━━━━━━━━━━━━━━━━━━━━\n`
                caption += `✨ *العنوان:* ${title}\n`
                caption += `📁 *النوع:* فيديو (مستند)\n`
                caption += `━━━━━━━━━━━━━━━━━━━━━━\n`
                caption += `🚀 *بواسطة GOKU BLACK BOT MD*`

                await conn.sendMessage(m.chat, {
                    document: typeof out === 'string' ? { url: out } : out,
                    fileName: `${title}.mp4`,
                    caption,
                    mimetype: 'video/mp4',
                    contextInfo: {
                        externalAdReply: {
                            title: title,
                            body: 'GOKU BLACK MP4 DOC',
                            thumbnailUrl: thumb,
                            mediaType: 1,
                            renderLargerThumbnail: true
                        }
                    }
                }, { quoted: m })
                await m.react('✅')
                return
            } catch (e) { throw e }
        }

    } catch (e) {
        console.log(e)
        m.reply(`❌ *عذراً يا ${name}، حدث خطأ أثناء تحويل الملف. حاول مرة أخرى.*`)
        await m.react('❌')
    }
}

handler.help = ['ytmp4doc', 'ytmp3doc']
handler.tags = ['downloader']
handler.command = /^(ytmp4doc|ytmp3doc|playaudiodoc|playdoc|playdoc2|playvideodoc)$/i
handler.register = true

export default handler
