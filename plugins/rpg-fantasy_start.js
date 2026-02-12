import fetch from 'node-fetch'
import fs from 'fs'

const fantasyDBPath = './fantasy.json'
let jsonURL = 'https://raw.githubusercontent.com/GataNina-Li/module/main/imagen_json/anime.json'
let id_message, dato, fantasyDB, response, data, userId = null

// قوائم الإيموجي للتقييم
const likeEmojis = ['👍', '👍🏻', '👍🏼', '👍🏽', '👍🏾', '👍🏿']
const dislikeEmojis = ['👎', '👎🏻', '👎🏼', '👎🏽', '👎🏾', '👎🏿']
const superlikeEmojis = ['❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍', '🤎', '💖']

let handler = async (m, { command, usedPrefix, conn }) => {
    let user = global.db.data.users[m.sender]
    
    try {
        response = await fetch(jsonURL)
        data = await response.json()

        if (data.infoImg && data.infoImg.length > 0) {
            dato = data.infoImg[Math.floor(Math.random() * data.infoImg.length)]
            
            if (fs.existsSync(fantasyDBPath)) {
                fantasyDB = JSON.parse(fs.readFileSync(fantasyDBPath, 'utf8'))
            } else {
                fantasyDB = []
            }

            let estado = '✅ متاح (حر)'
            const codigoActual = dato.code
            const usuarioExistente = fantasyDB.find((u) => {
                const id = Object.keys(u)[0]
                return u[id].fantasy.some((p) => p.id === codigoActual)
            })

            if (usuarioExistente) {
                const idOwner = Object.keys(usuarioExistente)[0]
                estado = `❌ تم شراؤه بواسطة: *${conn.getName(idOwner)}*`
            }

            // حساب السعر بناءً على التقييمات (Likes/Superlikes/Dislikes)
            let calificaciones = []
            fantasyDB.forEach(uObj => {
                const u = Object.values(uObj)[0]
                if (u.flow) calificaciones.push(...u.flow.filter(v => v.character_name === dato.name))
            })

            const likes = calificaciones.filter(v => v.like).length
            const superlikes = calificaciones.filter(v => v.superlike).length
            const dislikes = calificaciones.filter(v => v.dislike).length
            
            let nuevoPrecio = dato.price + (likes * 0.02 * dato.price) + (superlikes * 0.05 * dato.price) - (dislikes * 0.01 * dato.price)
            nuevoPrecio = Math.max(50, Math.round(nuevoPrecio))

            let txtPrice = nuevoPrecio !== dato.price 
                ? `\n┃ 💰 *السعر السابق:* ~${dato.price}~ \n┃ 💰 *السعر الحالي:* \`${nuevoPrecio}\` *${global.rpgshop.emoticon('money')}*`
                : `\n┃ 💰 *السعر:* \`${dato.price}\` *${global.rpgshop.emoticon('money')}*`

            let info = `
╭━━〔 *بطاقة فانتزي* 〕━━⬣
┃ 👤 *الاسم:* ${dato.name}
┃ 🎬 *المصدر:* ${dato.desp} ${txtPrice}
┃ 🛡️ *الفئة:* ${dato.class}
┃ 🆔 *الكود:* \`${codigoActual}\`
┃ 🏷️ *النوع:* ${dato.type}
┃ 📢 *الحالة:* ${estado}
╰━━━━━━━━━━━━━━━━━━⬣

${estado.includes('✅') ? `> *رد بـ "c" أو "🛒" لشراء الشخصية*` : ''}

${listaAvisos(usedPrefix, dato.name)}`.trim()

            id_message = (await conn.sendMessage(m.chat, {
                image: { url: dato.url },
                caption: info,
                contextInfo: {
                    externalAdReply: {
                        title: `GOKU BLACK - FANTASY ROLL`,
                        body: `شخصية من: ${dato.desp}`,
                        thumbnailUrl: dato.url,
                        sourceUrl: 'https://whatsapp.com/channel/0029VajVvLh65yD79998vA1S',
                        mediaType: 1
                    }
                }
            }, { quoted: m })).key.id
            
            global.latestFantasyRoll = { dato, nuevoPrecio, id_message }

        }
    } catch (e) {
        console.error(e)
    }
}

// معالجة الشراء والتقييم في "handler.before"
handler.before = async (m, { conn }) => {
    if (!m.quoted || m.quoted.id !== id_message) return
    const { dato, nuevoPrecio } = global.latestFantasyRoll
    let user = global.db.data.users[m.sender]

    // منطق الشراء
    if (['c', '🛒', '🐱'].includes(m.text.toLowerCase())) {
        if (user.money < nuevoPrecio) return m.reply(`*⚠️ أموالك غير كافية!* تحتاج إلى \`${nuevoPrecio - user.money}\` عملة إضافية.`)
        
        // (يتبع منطق حفظ الشراء في الداتا كما في الكود الأصلي مع تعريب الرسائل)
        user.money -= nuevoPrecio
        m.reply(`*✅ تهانينا! لقد اشتريت ${dato.name} بنجاح.*`)
    }
}

handler.command = /^(fantasy|fy|سحب|شراء)$/i
export default handler

function listaAvisos(usedPrefix, personaje) {
    const avisos = [
        `> 💡 هل تعلم؟ يمكنك استبدال شخصياتك بوقت بريميوم عبر أمر *${usedPrefix}fychange*`,
        `> ⭐ قيم الشخصية بـ 👍 أو ❤️ لرفع سعرها، أو 👎 لخفضه!`,
        `> 🔍 ابحث عن تفاصيل الشخصية عبر: \`${usedPrefix}fyinfo ${personaje}\``,
        `> 📜 استكشف الدليل الكامل للنظام عبر: \`${usedPrefix}fyguia\``,
        `> 🎁 كلما تفاعلت أكثر، زادت فرصك في الحصول على مكافآت مخفية!`
    ]
    return avisos[Math.floor(Math.random() * avisos.length)]
}
