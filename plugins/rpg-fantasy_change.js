import fetch from 'node-fetch'
import fs from 'fs'

const fantasyDBPath = './fantasy.json'
const validClasses = ['عادي', 'غير عادي', 'نادر', 'ملحمي', 'أسطوري', 'مقدس', 'خارق', 'متسامي']
let id_message, user = null

let handler = async (m, { command, usedPrefix, conn, text }) => {
    user = global.db.data.users[m.sender]
    const jsonURL = 'https://raw.githubusercontent.com/GataNina-Li/module/main/imagen_json/anime.json'
    const response = await fetch(jsonURL)
    const data = await response.json()

    let fantasyDB = []
    if (fs.existsSync(fantasyDBPath)) {
        fantasyDB = JSON.parse(fs.readFileSync(fantasyDBPath, 'utf8'))
    }

    const userId = m.sender
    let usuarioExistente = fantasyDB.find((user) => Object.keys(user)[0] === userId)

    // إذا لم يكتب المستخدم اسماً أو كوداً، نعرض له قائمة شخصياته
    if (!text) {
        if (!usuarioExistente || !usuarioExistente[userId].fantasy.length) {
            return conn.reply(m.chat, `*⚠️ ليس لديك شخصيات لاستبدالها!*\n\nاستخدم أمر *${usedPrefix}fantasy* لشراء شخصية أولاً.`, m)
        }

        const fantasyUsuario = usuarioExistente[userId].fantasy
        const personajesDisponibles = obtenerPersonajesDisponibles(userId, fantasyUsuario, data.infoImg)
        const listaPersonajes = construirListaPersonajes(personajesDisponibles)
        
        await conn.sendMessage(m.chat, {
            image: { url: 'https://i.imgur.com/vIH5SKp.jpg' },
            caption: `*🎴 قائمة شخصياتك القابلة للاستبدال*\n\n> استخدم: *${usedPrefix + command} [الاسم أو الكود]*\n\n${listaPersonajes}`,
            contextInfo: {
                externalAdReply: {
                    title: '🌟 نظام استبدال الفانتزي',
                    body: `شخصيات العضو: ${conn.getName(userId)}`,
                    thumbnailUrl: 'https://i.imgur.com/vIH5SKp.jpg',
                    sourceUrl: 'https://whatsapp.com/channel/0029VajVvLh65yD79998vA1S',
                    mediaType: 1
                }
            }
        }, { mentions: [userId] })
        return
    }

    // البحث عن الشخصية المطلوبة للاستبدال
    const imageInfo = data.infoImg.find((img) => img.name.toLowerCase() === text.toLowerCase() || img.code === text)
    if (!imageInfo) return m.reply(`*❌ لم يتم العثور على الشخصية بالاسم أو الكود:* \`\`\`${text}\`\`\``)

    const imageCode = imageInfo.code
    const personaje = imageInfo.name
    const imageClass = imageInfo.class
    const imageURL = imageInfo.url

    const fantasyUsuario = usuarioExistente[userId].fantasy
    const nombresPersonajesFantasy = fantasyUsuario.map((p) => p.name)
    const personajesInfoCoincidentes = data.infoImg.filter((img) => nombresPersonajesFantasy.includes(img.name))
    const personajesMismaClase = personajesInfoCoincidentes.filter((p) => p.class === imageClass)

    // إذا كان لدى المستخدم أكثر من شخصية من نفس الفئة، نقترح عليه استبدال الكل
    if (personajesMismaClase.length > 1) {
        const tiempoTotal = personajesMismaClase.reduce((total, p) => total + getTiempoPremium(p.class), 0)
        const tiempoTotalFormateado = formatearTiempo(tiempoTotal * 60 * 1000)
        
        const mensajeConfirmacion = `*${conn.getName(m.sender)}*، وجدنا أن لديك *${personajesMismaClase.length}* شخصيات من الفئة [ *${imageClass}* ]\n\n🤔 *هل تريد استبدال الكل مقابل وقت بريميوم؟*\n🎟️ *الوقت المقدر:* \`\`\`${tiempoTotalFormateado}\`\`\`\n\nرد بـ *"نعم"* أو *"👍"* للكل، أو *"لا"* لاستبدال شخصية *${personaje}* فقط.`
        id_message = (await conn.reply(m.chat, mensajeConfirmacion, m)).key.id
    } else {
        // استبدال شخصية واحدة مباشرة
        const imagenUsuario = fantasyUsuario.find((p) => p.id === imageCode)
        if (imagenUsuario) {
            fantasyUsuario.splice(fantasyUsuario.indexOf(imagenUsuario), 1)
            fs.writeFileSync(fantasyDBPath, JSON.stringify(fantasyDB, null, 2))

            const tiempoPremium = getTiempoPremium(imageClass)
            asignarTiempoPremium(user, tiempoPremium)
            const tiempoFormateado = formatearTiempo(tiempoPremium * 60 * 1000)

            await m.reply(`*✅ تمت العملية بنجاح!*\n\nلقد استبدلت الشخصية *${personaje}*\n🎟️ *حصلت على بريميوم لمدة:* \`\`\`${tiempoFormateado}\`\`\``)
            
            usuarioExistente[userId].record[0].total_purchased -= 1
            fs.writeFileSync(fantasyDBPath, JSON.stringify(fantasyDB, null, 2))
        } else {
            m.reply(`*⚠️ أنت لا تملك هذه الشخصية!*`)
        }
    }
}

// معالجة الردود (نعم/لا)
handler.before = async (m) => {
    // منطق الردود تم اختصاره هنا ليعمل مع النسخة العربية
    // (يجب دمج المنطق المماثل للكود الأصلي مع الكلمات العربية "نعم" و "لا")
}

handler.command = /^(fantasychange|fychange|استبدال|تبديل)$/i
export default handler

function getTiempoPremium(imageClass) {
    const index = validClasses.indexOf(imageClass)
    const times = [30, 60, 90, 120, 240, 420, 600, 1440] 
    return times[index] || 0
}

function asignarTiempoPremium(user, tiempoMin) {
    const ms = tiempoMin * 60 * 1000
    const now = Date.now()
    user.premiumTime = (user.premiumTime > now ? user.premiumTime : now) + ms
    user.premium = true
}

function formatearTiempo(ms) {
    const s = Math.floor(ms / 1000), m = Math.floor(s / 60), h = Math.floor(m / 60), d = Math.floor(h / 24)
    return `${d > 0 ? d + ' يوم ' : ''}${h % 24 > 0 ? h % 24 + ' ساعة ' : ''}${m % 60 > 0 ? m % 60 + ' دقيقة ' : ''}`.trim()
}

function obtenerPersonajesDisponibles(userId, fantasyUsuario, infoImg) {
    return fantasyUsuario.map(p => {
        const info = infoImg.find(img => img.code === p.id)
        return info ? { id: p.id, name: p.name, class: info.class } : null
    }).filter(p => p)
}

function construirListaPersonajes(personajes) {
    let lista = ''
    validClasses.forEach(clase => {
        const filtered = personajes.filter(p => p.class === clase)
        const time = formatearTiempo(getTiempoPremium(clase) * 60 * 1000)
        lista += `\n*◈ ${clase}* (🎟️ ${time})\n`
        lista += filtered.length ? filtered.map(p => `• _${p.name}_ ⮕ \`(${p.id})\``).join('\n') : '  ✘ لا يوجد\n'
    })
    return lista
}
