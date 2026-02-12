import axios from 'axios'

let handler = async (m, { conn, text, usedPrefix, command }) => {
    let name = await conn.getName(m.sender)
    
    if (!text) throw `🥊 *يا ${name}، يرجى إدخال كلمة للبحث أو رابط بينتريست (Pinterest)!*\n\n*مثال:*\n${usedPrefix + command} Anime\n${usedPrefix + command} https://pin.it/xxxxx`

    m.react('🔎')

    // إذا كان المدخل رابطاً، نقوم بالتحميل المباشر
    if (/^https?:\/\/[^\s]+$/i.test(text)) {
        try {
            let { data } = await axios.get(`${global.APIs.stellar.url}/dow/pinterest?url=${text}&key=${global.APIs.stellar.key}`)
            if (!data?.data) throw null

            const isVideo = data.data.format.includes('mp4')
            const fileType = isVideo ? 'video' : 'image'
            
            let caption = `✨ *تم التحميل بنجاح*\n📌 *العنوان:* ${data.data.title || '-'}\n🚀 *النوع:* ${isVideo ? 'فيديو' : 'صورة'}`

            await conn.sendMessage(m.chat, { [fileType]: { url: data.data.dl }, caption: caption }, { quoted: m })
            return m.react('✅')
        } catch {
            return m.reply('❌ *عذراً يا ${name}، فشل تحميل هذا الرابط.*')
        }
    }

    // إذا كان المدخل نصاً، نقوم بالبحث
    const apis = [
        `https://api.dorratz.com/v2/pinterest?q=${encodeURIComponent(text)}`,
        `https://api.siputzx.my.id/api/s/pinterest?query=${encodeURIComponent(text)}`,
        `${global.APIs.stellar.url}/search/pinterest?query=${encodeURIComponent(text)}&key=${global.APIs.stellar.key}`
    ]

    for (const api of apis) {
        try {
            const res = await axios.get(api)
            const data = res.data?.data || res.data
            
            if (Array.isArray(data) && data.length > 0) {
                const r = data[Math.floor(Math.random() * data.length)] // اختيار نتيجة عشوائية لزيادة التنوع
                const url = r.hd || r.image || r.images_url || r.pin
                
                if (!url) continue
                
                let caption = `🖼️ *نتائج البحث عن:* ${text}\n👤 *بواسطة:* ${r.fullname || r.upload_by || 'غير معروف'}\n🚀 *GOKU BLACK BOT*`
                
                await conn.sendMessage(m.chat, { image: { url }, caption }, { quoted: m })
                return m.react('✅')
            }
        } catch {
            continue
        }
    }

    return m.reply(`❌ *عذراً يا ${name}، لم يتم العثور على نتائج للبحث عن: ${text}*`)
}

handler.help = ['pinterest']
handler.tags = ['internet']
handler.command = /^(pinterest|بينت|بينتريست|pin)$/i
handler.money = 30

export default handler
