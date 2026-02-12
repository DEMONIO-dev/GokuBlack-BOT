import fetch from 'node-fetch'

let handler = async (m, {conn, args, usedPrefix, command}) => {
    let name = await conn.getName(m.sender)
    
    if (!args[0]) throw `🥊 *يا ${name}، يرجى إدخال رابط ملف Google Drive الصالح!*`
    
    let url = args[0]
    if (!(url && url.match(/drive\.google\.com\/file/i))) {
        throw `❌ *عذراً يا ${name}، هذا الرابط غير مدعوم. تأكد أنه رابط ملف وليس مجلد، وأنه عام للجميع.*`
    }

    m.react('⏳')

    try {
        var res = await fdrivedl(url)
    } catch (e) {
        throw `❌ *حدث خطأ غير متوقع أثناء جلب الملف. قد يكون الملف خاصاً أو الرابط تالفاً.*`
    }

    let caption = `
🥊 *GOKU BLACK - DRIVE DOWNLOADER*
━━━━━━━━━━━━━━━━━━━━━━
✨ *الاسم:* ${res.fileName}
💪 *الحجم:* ${formatBytes(res.sizeBytes)}
🚀 *النوع:* ${res.mimetype}
━━━━━━━━━━━━━━━━━━━━━━
*جاري إرسال الملف...*`.trim()

    m.reply(caption)

    let fileSize = formatBytes(res.sizeBytes)
    if (fileSize.includes('GB') && parseFloat(fileSize) > 1.5) {
        throw `⚠️ *الملف كبير جداً يا ${name}، الحد الأقصى للإرسال هو 1.5 جيجابايت.*`
    }

    await conn.sendMessage(m.chat, { 
        document: { url: res.downloadUrl }, 
        fileName: res.fileName, 
        mimetype: res.mimetype 
    }, { quoted: m })
    
    m.react('✅')
}

async function fdrivedl(url) {
    let id = (url.match(/\/?id=(.+)/i) || url.match(/\/d\/(.*?)\//))[1]
    if (!id) throw 'لم يتم العثور على معرف الملف'
    
    let res = await fetch(`https://drive.google.com/uc?id=${id}&authuser=0&export=download`, {
        method: 'post',
        headers: {
            'accept-encoding': 'gzip, deflate, br',
            'content-length': 0,
            'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
            origin: 'https://drive.google.com',
            'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/65.0.3325.181 Safari/537.36',
        }
    })
    
    let text = await res.text()
    let dataJson = JSON.parse(text.slice(4))
    let {fileName, sizeBytes, downloadUrl} = dataJson
    
    if (!downloadUrl) throw 'تجاوز الرابط عدد مرات التحميل المسموحة'
    
    let data = await fetch(downloadUrl)
    return {
        downloadUrl,
        fileName,
        sizeBytes,
        mimetype: data.headers.get('content-type')
    }
}

function formatBytes(bytes, decimals = 2) {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const dm = decimals < 0 ? 0 : decimals
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i]
}

handler.help = ['drive']
handler.tags = ['downloader']
handler.command = /^(drive|gdrive|درايف|تحميل_درايف)$/i
handler.register = true

export default handler
