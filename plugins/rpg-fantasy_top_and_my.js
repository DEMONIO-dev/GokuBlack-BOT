import { listaAvisos } from './rpg-fantasy_start.js' // تأكد من المسار الصحيح
import fetch from 'node-fetch'
import fs from 'fs'

const fantasyDBPath = './fantasy.json'
const validClasses = ['عادي', 'غير عادي', 'نادر', 'ملحمي', 'أسطوري', 'مقدس', 'خارق', 'متسامي']
let cantidadUsuariosRanking = 5

let handler = async (m, { command, usedPrefix, conn, text }) => {
    let who = m.mentionedJid && m.mentionedJid[0] ? m.mentionedJid[0] : (m.quoted ? m.quoted.sender : m.sender)
    const userId = who
    let user = global.db.data.users[userId]

    const jsonURL = 'https://raw.githubusercontent.com/GataNina-Li/module/main/imagen_json/anime.json'
    const response = await fetch(jsonURL)
    const data = await response.json()

    if (!fs.existsSync(fantasyDBPath)) {
        return m.reply(`*⚠️ لاستخدام هذا الأمر يجب أن تملك شخصية واحدة على الأقل. استخدم: ${usedPrefix}fy*`)
    }

    let fantasyDB = JSON.parse(fs.readFileSync(fantasyDBPath, 'utf8'))
    let usuarioExistente = fantasyDB.find((u) => Object.keys(u)[0] === userId)

    if (!usuarioExistente) {
        return conn.reply(m.chat, `*❌ لا توجد بيانات لهذا المستخدم. ابدأ بشراء الشخصيات أولاً!*`, m)
    }

    const idUsuario = Object.keys(usuarioExistente)[0]
    const fantasyUsuario = usuarioExistente[idUsuario].fantasy

    // بناء قائمة الشخصيات المملوكة مصنفة حسب الفئة
    const personajesPorClase = {}
    validClasses.forEach(c => personajesPorClase[c] = [])
    
    fantasyUsuario.forEach(p => {
        const info = data.infoImg.find(img => img.code === p.id)
        if (info) personajesPorClase[info.class || 'عادي'].push(p)
    })

    let listaPersonajes = ''
    validClasses.forEach(clase => {
        if (personajesPorClase[clase].length > 0) {
            listaPersonajes += `\n*◈ فئة: ${clase}*\n${personajesPorClase[clase].map(p => `  • _${p.name}_ 🆔 \`${p.id}\``).join('\n')}\n`
        }
    })

    // حساب الإحصائيات (Likes, Dislikes, الخ)
    let totalLikes = 0, totalSuperlikes = 0, totalDislikes = 0
    if (usuarioExistente[idUsuario].flow) {
        usuarioExistente[idUsuario].flow.forEach(f => {
            if (f.like) totalLikes++
            if (f.superlike) totalSuperlikes++
            if (f.dislike) totalDislikes++
        })
    }

    // ترتيب التوجهات (Top Ranking)
    let topPersonajes = fantasyDB
        .map(u => ({ id: Object.keys(u)[0], count: u[Object.keys(u)[0]].fantasy.length }))
        .sort((a, b) => b.count - a.count).slice(0, 5)

    let rankingTxt = topPersonajes.map((u, i) => `*${i + 1}.* @${u.id.split('@')[0]} ➜ \`${u.count}\` شخصية`).join('\n')

    let mensaje = `
*╭━━〔 🌟 إحصائيات الفانتزي 〕━━⬣*
┃ 👤 *المستخدم:* @${userId.split('@')[0]}
┃ 📦 *إجمالي الشخصيات:* \`${fantasyUsuario.length}\`
┃ 📊 *إجمالي التقييمات:* \`${totalLikes + totalSuperlikes + totalDislikes}\`
┃ 🔁 *عمليات النقل:* \`${usuarioExistente[idUsuario].record?.[0]?.total_character_transfer || 0}\`
*╰━━━━━━━━━━━━━━━━━━⬣*

*📂 ممتلكاتك من الشخصيات:*
${listaPersonajes || '_لا تملك أي شخصيات بعد._'}

*🎯 المهمات والتقدم:*
*◈ مهمة الجمع:* ${fantasyUsuario.length >= 30 ? '✅ اكتملت' : `_اشترِ ${30 - fantasyUsuario.length} شخصية إضافية للمكافأة القادمة._\n*التقدم:* \`[${fantasyUsuario.length}/30]\``}

*◈ مهمة التفاعل (👍):* \`[${totalLikes}/100]\` ${totalLikes >= 100 ? '✅' : '⏳'}

*◈ مهمة العشق (❤️):* \`[${totalSuperlikes}/100]\` ${totalSuperlikes >= 100 ? '✅' : '⏳'}

*🏆 لوحة الشرف (الأكثر امتلاكاً):*
${rankingTxt}

*⋯⋯⋯⋯⋯⋯⋯⋯⋯⋯⋯⋯⋯⋯⋯⋯⋯⋯*
> 💡 *نصيحة:* ${listaAvisos(usedPrefix, 'البوت')}
`.trim()

    await conn.sendMessage(m.chat, { text: mensaje, mentions: fantasyDB.map(u => Object.keys(u)[0]) }, { quoted: m })
}

handler.command = /^(fymy|fystats|إحصائياتي|ترتيبي)$/i
export default handler
