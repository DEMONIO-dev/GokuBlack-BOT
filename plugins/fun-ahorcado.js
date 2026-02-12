// قائمة الكلمات المعربة لتناسب المنصة العربية
const palabras = [
'غوكو', 'سياجين', 'تنين', 'كمبيوتر', 'هاتف', 'برمجة', 'بوت', 'ذكاء', 
'سيارة', 'طائرة', 'مدرسة', 'كتاب', 'قهوة', 'اسد', 'نمر', 'فيل', 
'كوكب', 'فضاء', 'نجم', 'قمر', 'شمس', 'بحر', 'محيط', 'جزيرة'
]

const intentosMaximos = 6
const gam = new Map()

function elegirPalabraAleatoria() {
    return palabras[Math.floor(Math.random() * palabras.length)]
}

function ocultarPalabra(palabra, letrasAdivinadas) {
    let palabraOculta = ''
    for (const letra of palabra) {
        palabraOculta += letrasAdivinadas.includes(letra) ? `${letra} ` : '_ '
    }
    return palabraOculta.trim()
}

function mostrarAhorcado(intentos) {
    const dibujo = [
        '  ____',
        '  |  |',
        intentos < 6 ? '  |  😵' : '  |',
        intentos < 5 ? '  |  /' : intentos < 4 ? '  |  /|' : intentos < 3 ? '  |  /|\\' : '  |',
        intentos < 2 ? '  |   /' : intentos < 1 ? '  |   / \\' : '  |',
        ' _|_'
    ]
    return dibujo.join('\n')
}

function juegoTerminado(sender, mensaje, palabra, letrasAdivinadas, intentos) {
    if (intentos === 0) {
        gam.delete(sender)
        return `😵 *لأسف خسرت!*\n\nالكلمة الصحيحة كانت: *"${palabra}"*\n\n${mostrarAhorcado(intentos)}\n━━━━━━━━━━━━━━━━━━━━`
    }

    if (!mensaje.includes('_')) {
        const expGanada = palabra.length >= 5 ? Math.floor(Math.random() * 1000) : Math.floor(Math.random() * 350)
        global.db.data.users[sender].exp += expGanada
        gam.delete(sender)
        return `🎉 *مبروووك الفوز!*\n\n🎯 الكلمة الصحيحة: *"${palabra}"*\n🏆 حصلت على: *${expGanada} XP*\n━━━━━━━━━━━━━━━━━━━━`
    }

    return `🎮 *لعبة المشنقة*\n${mostrarAhorcado(intentos)}\n━━━━━━━━━━━━━━━━━━━━\n\n✍️ *التقدم:* ${mensaje}\n\n📉 المحاولات المتبقية: *${intentos}*\n\nأرسل حرفاً واحداً للاستمرار!`
}

let handler = async (m, { conn, command }) => {
    const name = await conn.getName(m.sender)
    if (gam.has(m.sender)) return conn.reply(m.chat, `⚠️ يا ${name}، لديك لعبة قائمة بالفعل! أتممها أولاً.`, m)

    const palabra = elegirPalabraAleatoria()
    const letrasAdivinadas = []
    const intentos = intentosMaximos
    const mensaje = ocultarPalabra(palabra, letrasAdivinadas)

    gam.set(m.sender, { palabra, letrasAdivinadas, intentos })
    const text = `🪓 *لعبة المشنقة - GOKU BLACK*\n\n✍️ خمن الكلمة التالية:\n${mensaje}\n\n📉 المحاولات المتبقية: *${intentos}*\n\nأرسل حرفاً واحداً لبدء اللعبة!`
    conn.reply(m.chat, text, m)
}

handler.before = async (m, { conn }) => {
    const juego = gam.get(m.sender)
    if (!juego || !m.text) return
    
    // التحقق من أن المدخل حرف عربي أو إنجليزي واحد فقط
    if (m.text.length === 1 && /^[\u0600-\u06FFa-zA-Z]$/.test(m.text)) {
        const { palabra, letrasAdivinadas, intentos } = juego
        const letra = m.text.toLowerCase()

        if (!letrasAdivinadas.includes(letra)) {
            letrasAdivinadas.push(letra)
            if (!palabra.includes(letra)) {
                juego.intentos -= 1
            }
        }

        const mensaje = ocultarPalabra(palabra, letrasAdivinadas)
        const respuesta = juegoTerminado(m.sender, mensaje, palabra, letrasAdivinadas, juego.intentos)

        if (juego.intentos === 0 || !mensaje.includes('_')) {
            conn.reply(m.chat, respuesta, m)
        } else {
            const letrasErradas = letrasAdivinadas.filter((letra) => !palabra.includes(letra)).join(', ')
            gam.set(m.sender, { ...juego })
            conn.reply(m.chat, `${respuesta}\n\n❌ *الحروف الخاطئة:* ${letrasErradas || 'لا يوجد'}\n━━━━━━━━━━━━━━━━━━━━`, m)
        }
    } else if (gam.has(m.sender) && m.text.length > 1) {
        // تنبيه المستخدم إذا أرسل أكثر من حرف وهو في اللعبة
        // لا نفعل شيئاً هنا ليتجاهل البوت الرسائل الطويلة
    }
}

handler.help = ['مشنقة']
handler.tags = ['game']
handler.command = ['مشنقة', 'ahorcado']
handler.register = true

export default handler
