import { File } from 'megajs'
import mime from 'mime-types'

let handler = async (m, {conn, args, usedPrefix, text, command}) => {
    let name = await conn.getName(m.sender)

    try {
        if (!text) return m.reply(`🥊 *يا ${name}، يرجى إدخال رابط ميجا (Mega) الصالح!*`)
        
        await m.react('⏳')
        
        const file = File.fromURL(text)
        await file.loadAttributes()
        
        const fileExtension = file.name.split('.').pop().toLowerCase()
        const mimeType = mime.lookup(fileExtension) || 'application/octet-stream'
        
        let caption = `
🥊 *GOKU BLACK - MEGA DOWNLOADER*
━━━━━━━━━━━━━━━━━━━━━━
✨ *الاسم:* ${file.name}
💪 *الحجم:* ${formatBytes(file.size)}
🚀 *النوع:* ${mimeType}
━━━━━━━━━━━━━━━━━━━━━━
*جاري التحميل والإرسال...*`.trim()

        await m.reply(caption)

        // التحقق من الحجم (أقصى حد 1.8 جيجا لتجنب تعليق السيرفر)
        if (file.size >= 1800000000) {
            return m.reply(`⚠️ *عذراً يا ${name}، الملف كبير جداً (أكثر من 1.8 جيجا). لا يمكنني إرساله عبر واتساب.*`)
        }

        const data = await file.downloadBuffer()
        
        await conn.sendFile(m.chat, data, file.name, null, m, null, { mimetype: mimeType, asDocument: true })
        await m.react('✅')

    } catch (error) {
        console.error(error)
        return m.reply(`❌ *حدث خطأ يا ${name}:* ${error.message}`)
    }
}

handler.help = ['mega']
handler.tags = ['downloader']
handler.command = /^(mega|ميجا|تحميل_ميجا)$/i
handler.register = true

export default handler

function formatBytes(bytes) {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}
