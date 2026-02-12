import fs from 'fs'
import fetch from 'node-fetch'
import similarity from 'similarity'

let timeout = 60000 // 60 ثانية للألغاز والأفلام
let timeout2 = 20000 // 20 ثانية للأسئلة العامة (Trivia)
let poin = 500
const threshold = 0.72
let juegos = {}

// ملفات الاحتياط في حال تعطل الذكاء الاصطناعي
const archivosRespaldo = {
    acertijo: 'acertijo.json',
    pelicula: 'peliculas.json',
    trivia: 'trivia.json'
}

async function obtenerPregunta(tipo) {
    let prompt = ''
    if (tipo === 'acertijo') {
        prompt = 'أعطني لغزاً صعباً مع حله باللغة العربية بصيغة JSON: {"question": "<اللغز>", "response": "<الحل>"}. لا تكتب أي نص آخر خارج الـ JSON.'
    } else if (tipo === 'pelicula') {
        prompt = 'أعطني اسم فيلم مشهور باستخدام الإيموجي فقط كدليل بصيغة JSON: {"question": "<الإيموجي>", "response": "<اسم الفيلم>"}. لا تكتب أي نص آخر خارج الـ JSON.'
    } else if (tipo === 'trivia') {
        prompt = 'أعطني سؤال معلومات عامة مع خيارات بصيغة JSON: {"question": "<السؤال>\\n\\nA) ..\\n\\nB) ..\\n\\nC) ..", "response": "<حرف الإجابة الصحيحة>"}. لا تكتب أي نص آخر خارج الـ JSON.'
    }

    try {
        let gpt = await fetch(`${apis}/ia/gptweb?text=${encodeURIComponent(prompt)}`)
        let res = await gpt.json()
        if (res.data) {
            let dataText = res.data.match(/\{[\s\S]*\}/)?.[0] // استخراج الـ JSON فقط
            try {
                return JSON.parse(dataText)
            } catch (error) {
                console.error('Error parsing AI JSON')
            }
        }
    } catch (error) {
        console.error(`AI Error for ${tipo}`)
    }

    // العودة للملفات المحلية في حال فشل الذكاء الاصطناعي
    try {
        let archivo = `./src/game/${archivosRespaldo[tipo]}`
        if (fs.existsSync(archivo)) {
            let data = JSON.parse(fs.readFileSync(archivo))
            return data[Math.floor(Math.random() * data.length)]
        }
    } catch (error) { return null }
}

let handler = async (m, { conn, command }) => {
    let id = m.chat
    let name = await conn.getName(m.sender)

    if (juegos[id]) return m.reply(`🥊 *يا ${name}، لا تزال هناك لعبة قائمة في هذه الدردشة! أجب عليها أولاً.*`)

    try {
        let tipo = ''
        if (/^(لغز|acertijo|acert)$/i.test(command)) tipo = 'acertijo'
        else if (/^(فيلم|advpe|peliculas)$/i.test(command)) tipo = 'pelicula'
        else if (/^(سؤال|trivia)$/i.test(command)) tipo = 'trivia'
        
        if (!tipo) return

        m.react('🎮')
        let pregunta = await obtenerPregunta(tipo)
        if (!pregunta) return m.reply('❌ *فشل توليد السؤال، حاول مرة أخرى.*')

        let caption = `🥊 *GOKU BLACK - GAMES* 🥊\n`
        caption += `━━━━━━━━━━━━━━━━━━━━━━\n`
        
        if (tipo === 'acertijo') {
            caption += `🧩 *اللغز:* ${pregunta.question}\n\n`
            caption += `⏳ *الوقت:* ${timeout / 1000} ثانية\n`
        } else if (tipo === 'pelicula') {
            caption += `🎬 *خمن الفيلم من الإيموجي:* ${pregunta.question}\n\n`
            caption += `⏳ *الوقت:* ${timeout / 1000} ثانية\n`
        } else if (tipo === 'trivia') {
            caption += `🧐 *سؤال ذكاء:*\n${pregunta.question}\n\n`
            caption += `⏳ *الوقت:* ${timeout2 / 1000} ثانية\n`
        }

        caption += `💰 *الجائزة:* +${poin} XP\n`
        caption += `━━━━━━━━━━━━━━━━━━━━━━\n`
        caption += `✨ *أجب على هذه الرسالة للحل!*`

        let enviado = await conn.reply(m.chat, caption, m)
        
        juegos[id] = {
            tipo,
            pregunta,
            caption: enviado,
            puntos: poin,
            timeout: setTimeout(() => {
                if (juegos[id]) {
                    conn.reply(m.chat, `⏳ *انتهى الوقت!* \nالحل الصحيح كان: *${pregunta.response}*`, enviado)
                    delete juegos[id]
                }
            }, tipo === 'trivia' ? timeout2 : timeout)
        }
    } catch (e) { console.error(e) }
}

handler.before = async (m) => {
    let id = m.chat
    if (!juegos[id] || !m.quoted || !m.quoted.fromMe) return
    let juego = juegos[id]
    if (m.quoted.id !== juego.caption.key.id) return

    let respuestaCorrecta = juego.pregunta.response.toLowerCase().trim()
    let respuestaUsuario = m.text.toLowerCase().trim()

    if (respuestaUsuario === respuestaCorrecta) {
        global.db.data.users[m.sender].exp += juego.puntos
        m.reply(`✅ *إجابة صحيحة يا ${await conn.getName(m.sender)}!*\n\nلقد حصلت على +${juego.puntos} XP ⚡`)
        clearTimeout(juego.timeout)
        delete juegos[id]
    } else if (similarity(respuestaUsuario, respuestaCorrecta) >= threshold) {
        m.reply('🔥 *قريب جداً!* اقتربت من الحل الصحيح، حاول مرة أخرى.')
    } else {
        m.react('❌')
    }
}

handler.help = ['لغز', 'فيلم', 'سؤال']
handler.tags = ['game']
handler.command = /^(لغز|acertijo|acert|فيلم|peliculas|advpe|سؤال|trivia)$/i
handler.register = true

export default handler
