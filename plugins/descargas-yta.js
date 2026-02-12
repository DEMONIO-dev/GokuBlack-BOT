import fetch from 'node-fetch'
import yts from 'yt-search'
import { createRequire } from 'module'
const require = createRequire(import.meta.url)
const { ytmp3 } = require('@hiudyy/ytdl')

const LimitAud = 700 * 1024 * 1024 // 700MB

let handler = async (m, { text, conn, args, usedPrefix, command }) => {
  let name = await conn.getName(m.sender)
  
  // التحقق من الرابط أو اسم البحث
  if (!args[0]) {
    return m.reply(`🥊 *يا ${name}، يرجى إدخال رابط اليوتيوب أو اسم الأغنية!*\n\n*مثال:*\n${usedPrefix + command} https://youtu.be/xxxx`)
  }

  await m.react('⏳')
  
  const yt_play = await search(args.join(' '))
  let youtubeLink = ''
  const arg0 = (args[0] || '').trim()

  // تحديد الرابط المستهدف
  if (isYouTubeUrl(arg0)) {
    youtubeLink = arg0
  } else {
    const target = yt_play?.[0]?.url
    if (!target) throw '❌ لم يتم العثور على نتائج للبحث.'
    youtubeLink = target
  }

  await m.reply(`🎶 *جاري معالجة الصوت يا ${name}... انتظر قليلاً*`)

  try {
    // المحاولة الأولى باستخدام مكتبة hiudyy
    const result = await ytmp3(youtubeLink)
    let audioData = result
    let isDirect = true
    let fileSize = 0

    if (typeof audioData === 'string') {
      fileSize = await getFileSize(audioData)
      isDirect = false
    }

    const title = yt_play?.[0]?.title || 'Goku Black Audio'
    const fileName = `${sanitizeFilename(title)}.mp3`

    if (fileSize > LimitAud) {
      // إرسال كمستند إذا كان الملف ضخماً
      await conn.sendMessage(m.chat, {
        document: isDirect ? audioData : { url: audioData },
        mimetype: 'audio/mpeg',
        fileName,
        caption: `🥊 *تم الإرسال كمستند لكبر الحجم*\n🎬 *${title}*`
      }, { quoted: m })
    } else {
      // إرسال كملف صوتي عادي
      await conn.sendMessage(m.chat, {
        audio: isDirect ? audioData : { url: audioData },
        mimetype: 'audio/mpeg',
        fileName
      }, { quoted: m })
    }
    await m.react('✅')

  } catch (e) {
    console.log(`خطأ في المحاولة الأولى، الانتقال للسيرفر البديل...`)
    try {
      // المحاولة الثانية باستخدام سيرفر Sanka
      const sanka = await getFromSanka(youtubeLink)
      const audioUrl = sanka.download
      const title = yt_play?.[0]?.title || sanka.title || 'Goku Black Audio'
      const fileName = `${sanitizeFilename(title)}.mp3`

      await conn.sendMessage(m.chat, {
        audio: { url: audioUrl },
        mimetype: 'audio/mpeg',
        fileName
      }, { quoted: m })
      await m.react('✅')

    } catch (e2) {
      console.log(e2)
      m.reply(`❌ *عذراً يا ${name}، فشل تحميل الصوت. قد يكون الفيديو محمي أو السيرفر متوقف.*`)
      await m.react('❌')
    }
  }
}

handler.help = ['ytmp3']
handler.tags = ['downloader']
handler.command = /^(audio|fgmp3|dlmp3|getaud|yta|ytmp3|صوت)$/i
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

function sanitizeFilename(name = 'audio') {
  return String(name).replace(/[\\/:*?"<>|]/g, '').slice(0, 200)
}

function isYouTubeUrl(u = '') {
  try {
    const { hostname } = new URL(u)
    return /(^|\.)youtube\.com$/.test(hostname) || /(^|\.)youtu\.be$/.test(hostname)
  } catch { return false }
}

async function getFromSanka(youtubeUrl) {
  const endpoint = `https://www.sankavollerei.com/download/ytmp3?apikey=planaai&url=${encodeURIComponent(youtubeUrl)}`
  const res = await fetch(endpoint)
  const json = await res.json()
  if (!json?.status) throw 'خطأ في السيرفر البديل'
  return json.result
}
