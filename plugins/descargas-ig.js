import fetch from 'node-fetch'
import axios from 'axios'

const handler = async (m, { conn, args, command, usedPrefix }) => {
    let name = await conn.getName(m.sender)
    
    // التحقق من الرابط
    if (!args[0]) throw `🥊 *يا ${name}، يرجى إدخال رابط إنستغرام صالح (فيديو، ريلز، أو صورة)!*`

    // إرسال رسالة انتظار وتفاعل
    const { key } = await conn.sendMessage(m.chat, { text: '⏳ *جاري معالجة الرابط...*' }, { quoted: m })
    await m.react('⏳')

    try {
        // المحاولة الأولى: API Siputzx
        const res = await fetch(`https://api.siputzx.my.id/api/d/igdl?url=${args[0]}`)
        const data = await res.json()
        
        if (data && data.data) {
            for (let item of data.data) {
                const fileType = item.url.includes('.webp') || item.url.includes('.jpg') ? 'image' : 'video'
                await conn.sendFile(m.chat, item.url, fileType === 'image' ? 'ig.jpg' : 'ig.mp4', `✅ *تم التحميل بواسطة GOKU BLACK*`, m)
            }
            await conn.sendMessage(m.chat, { text: '✅ *تم الإرسال بنجاح!*', edit: key })
            return await m.react('✅')
        }
    } catch (e) {
        console.log('Error 1: IG Download failed')
    }

    try {
        // المحاولة الثانية: API بديلة (Agatz/Delius)
        const apiUrl = `https://api.dorratz.com/igdl?url=${encodeURIComponent(args[0])}`
        const apiResponse = await fetch(apiUrl)
        const res = await apiResponse.json()
        
        if (res && res.data) {
            for (let media of res.data) {
                await conn.sendFile(m.chat, media.url, 'ig.mp4', `✅ *تم التحميل لـ ${name}*`, m)
            }
            await conn.sendMessage(m.chat, { text: '✅ *تم الإرسال!*', edit: key })
            return await m.react('✅')
        }
    } catch (e) {
        console.log('Error 2: IG Download failed')
        // رسالة الخطأ النهائية
        await conn.sendMessage(m.chat, { text: `❌ *عذراً يا ${name}، فشل تحميل المحتوى. تأكد أن الحساب عام وليس خاصاً.*`, edit: key })
        await m.react('❌')
    }
}

handler.help = ['instagram']
handler.tags = ['downloader']
handler.command = /^(instagram|ig(dl)?|انستا|انستقرام)$/i
handler.limit = 2
handler.register = true

export default handler
