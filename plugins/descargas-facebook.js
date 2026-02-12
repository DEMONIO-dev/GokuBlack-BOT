import fg from 'api-dylux'
import fetch from 'node-fetch'
import { facebookdl } from '../lib/facebookscraper.js'
import axios from 'axios'

const handler = async (m, {conn, args, command, usedPrefix}) => {
    let name = await conn.getName(m.sender)
    
    // التحقق من وجود الرابط
    if (!args[0]) return m.reply(`🥊 *يا ${name}، يرجى إدخال رابط فيديو فيسبوك!*\n\n*مثال:*\n${usedPrefix + command} https://www.facebook.com/watch?v=636541475139`)

    // التحقق من صحة الرابط
    if (!args[0].match(/www.facebook.com|fb.watch/g)) return m.reply(`❌ *عذراً يا ${name}، الرابط الذي أدخلته غير صالح لفيسبوك.*`)

    await m.react('⏱️')

    try {
        // المحاولة الأولى: API Dorratz
        const apiUrl = `https://api.dorratz.com/fbvideo?url=${args[0]}`
        const response = await fetch(apiUrl)
        const data = await response.json()
        
        const videosConUrl = data.filter((v) => typeof v.url === 'string' && v.url.startsWith('http'))
        const prioridades = ['1080p', '720p (HD)']
        let videoSeleccionado = null

        for (const resolucion of prioridades) {
            videoSeleccionado = videosConUrl.find((v) => v.resolution === resolucion)
            if (videoSeleccionado) break
        }

        if (!videoSeleccionado) videoSeleccionado = videosConUrl[0]

        if (videoSeleccionado) {
            let cap = `✨ *الجودة:* ${videoSeleccionado.resolution}\n🚀 *GOKU BLACK BOT MD*`
            await conn.sendFile(m.chat, videoSeleccionado.url, 'fb.mp4', cap, m)
            await m.react('✅')
            return
        }
    } catch (e) {
        console.log('Error en Intento 1')
    }

    // محاولة بديلة: API Agatz
    try {
        const api = await fetch(`https://api.agatz.xyz/api/facebook?url=${args[0]}`)
        const data = await api.json()
        const videoUrl = data.data.hd || data.data.sd
        if (videoUrl) {
            await conn.sendFile(m.chat, videoUrl, 'fb.mp4', `✅ *تم التحميل بنجاح*\n🚀 *بواسطة GOKU BLACK*`, m)
            await m.react('✅')
            return
        }
    } catch (e) {
        console.log('Error en Intento 2')
    }

    // محاولات إضافية باستخدام مكتبات أخرى في حال فشل الـ APIs
    try {
        const ress = await fg.fbdl(args[0])
        const urll = ress.data[0].url
        await conn.sendFile(m.chat, urll, 'fb.mp4', `✅ *تم التحميل*`, m)
        await m.react('✅')
    } catch (e) {
        m.reply(`❌ *عذراً يا ${name}، فشل تحميل الفيديو حالياً. تأكد أن الفيديو عام وليس خاصاً.*`)
    }
}

handler.help = ['facebook']
handler.tags = ['downloader']
handler.command = /^(facebook|fb|فيس|فيسبوك|fbdl)$/i
handler.limit = 3

export default handler
