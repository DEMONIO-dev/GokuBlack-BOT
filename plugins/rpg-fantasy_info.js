// Código elaborado por: https://github.com/GataNina-Li

import fetch from 'node-fetch'
import fs from 'fs'

const fantasyDBPath = './fantasy.json'
const jsonURL = 'https://raw.githubusercontent.com/GataNina-Li/module/main/imagen_json/anime.json'

let handler = async (m, { command, usedPrefix, text, conn }) => {
    let user = global.db.data.users[m.sender]
    const response = await fetch(jsonURL)
    const data = await response.json()

    if (!text) {
        return conn.reply(m.chat, `> *⚠️ يرجى إدخال اسم الشخصية أو الكود الخاص بها.*\n\n*مثال:* \`${usedPrefix + command} سون غوكو\`\n> يمكنك رؤية القائمة باستخدام: *${usedPrefix}fyl*`, m)
    }

    const personaje = data.infoImg.find((p) => p.name.toLowerCase() === text.toLowerCase() || p.code === text)

    if (!personaje) {
        return conn.reply(m.chat, `> *❌ لم يتم العثور على معلومات لهذه الشخصية.*\n\nتأكد من كتابة الاسم بشكل صحيح أو استخدم الكود الخاص بها.`, m)
    }

    const { url: imagen, name: nombre, desp: origen, info: descripcion, price: precio, class: clase, type: tipo, code: codigo } = personaje

    let calificacionTotal = 0, cantidadLikes = 0, cantidadSuperlikes = 0, cantidadDislikes = 0
    let fantasyDB = []
    
    if (fs.existsSync(fantasyDBPath)) {
        fantasyDB = JSON.parse(fs.readFileSync(fantasyDBPath, 'utf8'))
        fantasyDB.forEach((u) => {
            const id = Object.keys(u)[0]
            const flow = u[id].flow
            if (flow) {
                flow.forEach((voto) => {
                    if (voto.character_name === nombre) {
                        if (voto.like) cantidadLikes++
                        if (voto.superlike) cantidadSuperlikes++
                        if (voto.dislike) cantidadDislikes++
                    }
                })
            }
        })
        calificacionTotal = cantidadLikes + cantidadSuperlikes + cantidadDislikes
    }

    let estado = '🆓 شخصية حرة (متاحة للشراء)'
    const usuarioExistente = fantasyDB.find((u) => {
        const id = Object.keys(u)[0]
        return u[id].fantasy.some((p) => p.id === codigo)
    })
    
    if (usuarioExistente) {
        const idOwner = Object.keys(usuarioExistente)[0]
        estado = `👤 مملوكة لـ: *${conn.getName(idOwner)}*`
    }

    await conn.reply(m.chat, '> *🔍 جاري استخراج البيانات من الأرشيف والذكاء الاصطناعي...*\n_يرجى الانتظار قليلاً..._', m)

    // تحديد عدد الأسئلة بناءً على حالة البريميوم
    const limitPreguntas = !user.premiumTime ? 1 : 5
    const preguntas = obtenerPreguntas(nombre, limitPreguntas)
    const respuestas = []
    
    for (const pregunta of preguntas) {
        try {
            const res = await fetch(`https://api.cafirexos.com/api/chatgpt?text=${pregunta}&name=${m.name}&prompt=Responderás de forma concisa en árabe`)
            const aiData = await res.json()
            respuestas.push(aiData.resultado || 'تعذر الحصول على رد')
        } catch {
            respuestas.push('خطأ في الاتصال بالذكاء الاصطناعي')
        }
    }

    let mensaje = `
╭━━〔 *تفاصيل الشخصية* 〕━━⬣
┃ 👤 *الاسم:* ${nombre}
┃ 🎬 *المصدر:* ${origen}
┃ 💰 *السعر:* \`${precio.toLocaleString()}\` *${global.rpgshop.emoticon('money')}*
┃ 🛡️ *الفئة:* ${clase}
┃ 🏷️ *النوع:* ${tipo}
┃ 🆔 *الكود:* ${codigo}
┃ 📝 *الوصف:* ${descripcion}
┃ ┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
┃ ⭐ *إجمالي التقييمات:* \`${calificacionTotal}\`
┃ 👍 \`${cantidadLikes}\` | ❤️ \`${cantidadSuperlikes}\` | 👎 \`${cantidadDislikes}\`
┃ ┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
┃ 📢 *الحالة:* ${estado}
╰━━━━━━━━━━━━━━━━━━⬣

> 🧪 *معلومات مدعومة بالذكاء الاصطناعي:*
${preguntas.map((p, i) => `\n*✪ ${p}*\n${respuestas[i]}`).join('\n')}
`

    if (!user.premiumTime) {
        mensaje += `\n\n*✨ كن مستخدماً 🎟️ بريميوم لفتح المزيد من المعلومات!*\n> استخدم أمر: *${usedPrefix}fychange*`
    }

    await conn.sendMessage(m.chat, {
        image: { url: imagen },
        caption: mensaje.trim(),
        contextInfo: {
            externalAdReply: {
                title: `GOKU BLACK - موسوعة الشخصيات`,
                body: `معلومات عن: ${nombre}`,
                thumbnailUrl: imagen,
                sourceUrl: 'https://whatsapp.com/channel/0029VajVvLh65yD79998vA1S',
                mediaType: 1
            }
        }
    }, { quoted: m })
}

handler.command = /^(fantasyinfo|fyinfo|معلومات_الشخصية|شخصية)$/i
export default handler

function obtenerPreguntas(nombre, cantidad) {
    const pool = [
        `ما هو الدور الرئيسي لـ ${nombre} في قصته؟`,
        `ما هي القدرات القتالية لـ ${nombre}؟`,
        `من هو المؤلف الذي ابتكر شخصية ${nombre}؟`,
        `ما هي السمات الشخصية التي تميز ${nombre}؟`,
        `هل هناك حقائق غريبة لا يعرفها الجميع عن ${nombre}؟`,
        `كيف كانت نهاية أو آخر ظهور لـ ${nombre}؟`,
        `من هم أعداء ${nombre} الأساسيين؟`,
        `ما هو المعنى الكامن وراء اسم ${nombre}؟`
    ]
    return pool.sort(() => 0.5 - Math.random()).slice(0, cantidad)
}
