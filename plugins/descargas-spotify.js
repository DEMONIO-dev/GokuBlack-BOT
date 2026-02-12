import axios from 'axios'

const SEARCH_API = 'https://delirius-apiofc.vercel.app/search/spotify?q='
const DL_API = 'https://delirius-apiofc.vercel.app/download/spotifydl?url='

let handler = async (m, {conn, text, usedPrefix, command}) => {
    let name = await conn.getName(m.sender)

    if (!text) {
        throw `🥊 *يا ${name}، يرجى إدخال اسم الأغنية أو رابط سبوتيفاي!*\n\n*مثال:*\n${usedPrefix + command} Moonlight - XXXTentacion`
    }

    try {
        await m.react('⏳')

        // التحقق مما إذا كان المدخل رابط سبوتيفاي
        const isSpotifyUrl = /https?:\/\/open\.spotify\.com\/(track|album|playlist|episode)\/[A-Za-z0-9]+/i.test(text)

        let trackUrl = text.trim()
        let picked = null

        if (!isSpotifyUrl) {
            // البحث عن الأغنية إذا لم يكن المدخل رابطاً
            const sURL = `${SEARCH_API}${encodeURIComponent(text.trim())}`
            const {data: sRes} = await axios.get(sURL, {timeout: 25000})

            if (!sRes?.status || !Array.isArray(sRes?.data) || sRes.data.length === 0) {
                throw new Error('لم يتم العثور على نتائج للبحث.')
            }

            picked = sRes.data[0]
            trackUrl = picked.url
        }

        // جلب رابط التحميل
        const dURL = `${DL_API}${encodeURIComponent(trackUrl)}`
        const {data: dRes} = await axios.get(dURL, {timeout: 25000})

        if (!dRes?.status || !dRes?.data?.url) {
            throw new Error('تعذر الحصول على رابط التحميل.')
        }

        const {
            title = picked?.title || 'غير معروف',
            author = picked?.artist || 'غير معروف',
            image = picked?.image || '',
            duration = 0,
            url: download
        } = dRes.data || {}

        // تحويل الوقت إلى دقائق وثواني
        const toMMSS = (ms) => {
            const totalSec = Math.floor((+ms || 0) / 1000)
            const mm = String(Math.floor(totalSec / 60)).padStart(2, '0')
            const ss = String(totalSec % 60).padStart(2, '0')
            return `${mm}:${ss}`
        }
        
        const mmss = duration && Number.isFinite(+duration) ? toMMSS(duration) : picked?.duration || '--:--'
        const cover = image || picked?.image || ''

        let info = `🥊 *GOKU BLACK - SPOTIFY* 🥊\n`
        info += `━━━━━━━━━━━━━━━━━━━━━━\n`
        info += `✨ *العنوان:* ${title}\n`
        info += `👤 *الفنان:* ${author}\n`
        info += `⏳ *المدة:* ${mmss}\n`
        info += `🔗 *الرابط:* ${trackUrl}\n`
        info += `━━━━━━━━━━━━━━━━━━━━━━\n`
        info += `🚀 *جاري إرسال الموسيقى...*`

        // إرسال معلومات الأغنية مع الصورة
        await conn.sendMessage(m.chat, {
            text: info,
            contextInfo: {
                externalAdReply: {
                    showAdAttribution: true,
                    renderLargerThumbnail: true,
                    title: 'Spotify Downloader',
                    body: author,
                    mediaType: 1,
                    thumbnailUrl: cover,
                    sourceUrl: trackUrl
                }
            }
        }, {quoted: m})

        // إرسال ملف الصوت
        await conn.sendMessage(m.chat, {
            audio: {url: download},
            fileName: `${title}.mp3`,
            mimetype: 'audio/mpeg'
        }, {quoted: m})

        await m.react('✅')

    } catch (e) {
        console.log(e)
        m.react('❌')
        m.reply(`❌ *عذراً يا ${name}، حدث خطأ أثناء معالجة طلب سبوتيفاي.*`)
    }
}

handler.help = ['spotify']
handler.tags = ['downloader']
handler.command = /^(spotify|سبوتيفاي|music|موسيقى)$/i
handler.register = true
handler.limit = 1

export default handler
