import { sticker } from '../lib/sticker.js'

let handler = async (m, { conn }) => {
    // التحقق مما إذا كانت ميزة الملصقات مفعلة في الدردشة
    if (db.data.chats[m.chat].stickers) {
        let nombre = '🐈 GOKU BLACK BOT MD'
        let nombre2 = 'DEMONIO-dev'

        // 1. ملصقات السعادة والتحريك
        if (/^متحرك|متحركة|سعيد|سعادة|فرح|فرحان|متحمس|متحمسة|animada|animado|feliz$/i.test(m.text)) {
            let stiker = await sticker(null, s[Math.floor(Math.random() * s.length)], nombre, nombre2)
            await delay(2000)
            if (stiker) return await sendSticker(conn, m, stiker)
        }

        // 2. ملصقات الحب واللطافة
        if (/^لطيف|لطيفة|حب|قلب|جميلة|جميل|love|corazon|lindo|linda$/i.test(m.text)) {
            let stiker = await sticker(null, s2[Math.floor(Math.random() * s2.length)], nombre, nombre2)
            await delay(2000)
            if (stiker) return await sendSticker(conn, m, stiker)
        }

        // 3. ملصقات الحزن والبكاء
        if (/^يبكي|بقاء|حزين|حزينة|أبكي|دموع|llorar|llorando|sad$/i.test(m.text)) {
            let stiker = await sticker(null, s3[Math.floor(Math.random() * s3.length)], nombre, nombre2)
            await delay(2000)
            if (stiker) return await sendSticker(conn, m, stiker)
        }

        // 4. ملصقات الموافقة (OK)
        if (/^تم|موافق|أوكي|حسنا|ماشي|ok|okay|👌$/i.test(m.text)) {
            let stiker = await sticker(null, s4[Math.floor(Math.random() * s4.length)], nombre, nombre2)
            await delay(2000)
            if (stiker) return await sendSticker(conn, m, stiker)
        }

        // 5. ملصقات الضحك (XD)
        if (/^ههه|هههه|ضحك|خخخ|xd|😂|🤣|🤪$/i.test(m.text)) {
            let stiker = await sticker(null, s8[Math.floor(Math.random() * s8.length)], nombre, nombre2)
            await delay(2000)
            if (stiker) return await sendSticker(conn, m, stiker)
        }

        // 6. ملصقات التفكير
        if (/^يفكر|تفكير|هممم|ممم|🤔|piensa$/i.test(m.text)) {
            let stiker = await sticker(null, s7[Math.floor(Math.random() * s7.length)], nombre, nombre2)
            await delay(2000)
            if (stiker) return await sendSticker(conn, m, stiker)
        }
    }
}

// دالة مساعدة لإرسال الملصق مع الحقوق الجديدة
async function sendSticker(conn, m, stiker) {
    return conn.sendFile(m.chat, stiker, 'sticker.webp', '', m, true, {
        contextInfo: {
            externalAdReply: {
                showAdAttribution: false,
                title: 'GOKU BLACK BOT MD',
                body: 'By: DEMONIO-dev',
                mediaType: 2,
                sourceUrl: 'https://github.com/DEMONIO-dev',
                thumbnailUrl: 'https://telegra.ph/file/aea15921a50814cf331ae.jpg'
            }
        }
    }, { quoted: m })
}

handler.customPrefix = /متحرك|سعيد|فرح|لطيف|حب|قلب|يبكي|حزين|تم|موافق|أوكي|ههه|ضحك|يفكر|🤔|😂|👌/i
handler.command = new RegExp()
handler.exp = 50
export default handler

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

// الروابط (تم الإبقاء عليها كما هي لضمان عمل الملصقات)
const s = ['https://c.tenor.com/-8qgEEd80skAAAAi/chika.gif', 'https://c.tenor.com/GLpWclhFs28AAAAi/mine-funny.gif', 'https://c.tenor.com/KyoAsIz_GH8AAAAi/heat-wave.gif']
const s2 = ['https://media1.giphy.com/media/2dQ3FMaMFccpi/giphy.gif', 'https://c.tenor.com/2HJox6Gn7AkAAAAC/anime-hearts.gif']
const s3 = ['https://media1.giphy.com/media/OPU6wzx8JrHna/giphy.gif', 'https://c.tenor.com/iZukxR3qFRQAAAAi/gato-pls-pls-cat.gif']
const s4 = ['https://media.makeameme.org/created/uh-ok-5ca824.jpg', 'https://i.pinimg.com/originals/9a/da/00/9ada0026337e175c787b9b47a3cd3de5.jpg']
const s7 = ['https://c.tenor.com/BBNrRQkKdcUAAAAi/anime.gif', 'https://c.tenor.com/OHMxfMcU4eQAAAAi/anime-girl.gif']
const s8 = ['https://c.tenor.com/SlyuVaDqEdMAAAAd/lizard-dancing-xd.gif', 'https://i.gifer.com/99do.gif']
