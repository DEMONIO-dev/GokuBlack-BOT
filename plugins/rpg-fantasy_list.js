import fetch from 'node-fetch'
import fs from 'fs'

let numPersonaje = 10
let currentPage = null
const fantasyDBPath = './fantasy.json'

let handler = async (m, { command, usedPrefix, conn, text }) => {
    const jsonURL = 'https://raw.githubusercontent.com/GataNina-Li/module/main/imagen_json/anime.json'
    const response = await fetch(jsonURL)
    const data = await response.json()

    // ترتيب الفئات بالعربية
    const classOrder = ['عادي', 'غير عادي', 'نادر', 'ملحمي', 'أسطوري', 'مقدس', 'خارق', 'متسامي']
    
    const allCharacters = data.infoImg.map((character) => `• ${character.name}`).join('\n')
    const totalCharacters = data.infoImg.length

    // تصنيف حسب الفئة
    const charactersByClass = {}
    data.infoImg.forEach((character) => {
        const classType = character.class // تأكد أن الفئات في JSON تم تعريبها أو استبدلها هنا
        if (!charactersByClass[classType]) charactersByClass[classType] = []
        charactersByClass[classType].push(`• ${character.name}`)
    })

    // جلب قاعدة البيانات لحساب الأسعار المعدلة بالتقييمات
    let databaseFY = []
    if (fs.existsSync(fantasyDBPath)) {
        databaseFY = JSON.parse(fs.readFileSync(fantasyDBPath, 'utf8'))
    }

    const calculatePrice = (calificaciones, character) => {
        const likes = calificaciones.filter((v) => v.like).length || 0
        const superlikes = calificaciones.filter((v) => v.superlike).length || 0
        const dislikes = calificaciones.filter((v) => v.dislike).length || 0
        
        let nuevoPrecio = character.price + (likes * 0.02 * character.price) + (superlikes * 0.05 * character.price) - (dislikes * 0.01 * character.price)
        return Math.max(50, Math.round(nuevoPrecio))
    }

    // تصفية الشخصيات حسب السعر (رخيصة < 700 | غالية > 700)
    const getMappedCharacters = (filterFn) => {
        return data.infoImg.filter(filterFn).map((character) => {
            let userVotes = []
            databaseFY.forEach(uObj => {
                const u = Object.values(uObj)[0]
                if (u.flow) userVotes.push(...u.flow.filter(v => v.character_name === character.name))
            })
            const finalPrice = calculatePrice(userVotes, character)
            return { name: character.name, priceDisplay: `\`${finalPrice}\` 💰`, finalPrice }
        }).sort((a, b) => a.finalPrice - b.finalPrice)
    }

    const lowCost = getMappedCharacters(c => c.price <= 700).map(c => `• ${c.name} » ${c.priceDisplay}`)
    const highCost = getMappedCharacters(c => c.price > 700).map(c => `• ${c.name} » ${c.priceDisplay}`)

    // نظام الصفحات
    currentPage = text ? parseInt(text) : 1
    const totalPages = Math.ceil(totalCharacters / numPersonaje)

    if (isNaN(currentPage) || currentPage < 1 || currentPage > totalPages) {
        return m.reply(`*⚠️ رقم صفحة غير صالح. اختر بين 1 و ${totalPages}*`)
    }

    const pp = 'https://telegra.ph/file/343d26ea0d2621d47539c.jpg'
    
    let replyText = `
*╭━━〔 🎴 أرشيف الشخصيات 〕━━⬣*
┃ 📊 *الإجمالي:* ${totalCharacters} شخصية
┃ 📄 *الصفحة:* ${currentPage} / ${totalPages}
*╰━━━━━━━━━━━━━━━━━━⬣*

*💡 ملاحظة:* للتنقل استخدم \`${usedPrefix + command} [الرقم]\`

*🟢 شخصيات اقتصادية (≤ 700):*
${chunkArray(lowCost, numPersonaje)[currentPage - 1]?.join('\n') || '🏁 لا يوجد المزيد'}

*🔴 شخصيات فاخرة (> 700):*
${chunkArray(highCost, numPersonaje)[currentPage - 1]?.join('\n') || '🏁 لا يوجد المزيد'}

*📂 تصنيف الفئات (صفحة ${currentPage}):*
${formatClassList(charactersByClass, classOrder, currentPage)}

> *استخدم ${usedPrefix}fyinfo [الاسم] لمعرفة تفاصيل أي شخصية.*
`.trim()

    await conn.sendMessage(m.chat, {
        image: { url: pp },
        caption: replyText,
        contextInfo: {
            externalAdReply: {
                title: 'GOKU BLACK - قائمة الفانتزي',
                body: `تصفح أرشيف الشخصيات المتاحة`,
                thumbnailUrl: pp,
                sourceUrl: 'https://whatsapp.com/channel/0029VajVvLh65yD79998vA1S',
                mediaType: 1
            }
        }
    }, { quoted: m })
}

function chunkArray(array, size) {
    const result = []
    for (let i = 0; i < array.length; i += size) result.push(array.slice(i, i + size))
    return result
}

function formatClassList(list, order, page) {
    let res = ''
    order.forEach(clase => {
        if (list[clase]) {
            const chunks = chunkArray(list[clase], 5) // عرض 5 شخصيات من كل فئة لتجنب الطول الزائد
            if (chunks[page - 1]) {
                res += `\n*◈ ${clase}:*\n${chunks[page - 1].join('\n')}\n`
            }
        }
    })
    return res || '🏁 لا يوجد المزيد من التصنيفات في هذه الصفحة'
}

handler.command = /^(fylista|fyl|قائمة_الفانتزي|شخصيات)$/i
export default handler
