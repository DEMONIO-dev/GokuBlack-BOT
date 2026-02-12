import axios from 'axios'

// متغيرات اللعبة (Sopa de Letras)
let fila, columna, sopaNube, sopaPalabra, sopaDir, userSP, cambioLetra, diamante = null
let intentos = 0

let handler = async (m, { conn, command, text, usedPrefix, args }) => {
    // التحقق من تفعيل الألعاب في قاعدة البيانات
    if (!global.db.data.chats[m.chat].game && !m.fromMe) 
        throw `⚠️ *الألعاب معطلة في هذا الجروب!* تواصل مع الأدمن لتفعيلها.`

    const wm = 'GOKU BLACK BOT MD'
    const vs = 'V2.5'

    // --- [ 1. أوامر الترفيه: piropo, chiste, reto, verdad ] ---
    if (/^(piropo|chiste|reto|verdad)$/i.test(command)) {
        let queries = {
            piropo: 'Cuéntame un piropo corto, solo el piropo.',
            chiste: 'Cuéntame un chiste nuevo 2024, solo el chiste.',
            reto: 'Dame un reto interesante para hacer en WhatsApp.',
            verdad: 'Dame una pregunta de verdad muy intrigante.'
        }
        
        let result
        try {
            let response = await axios.post('https://luminai.my.id', {
                content: queries[command],
                user: m.sender,
                prompt: command
            })
            result = response.data.result
        } catch {
            // نظام الطوارئ: السحب من القوائم المحلية إذا فشل الإنترنت
            if (command == 'piropo') result = global.piropo.getRandom()
            if (command == 'chiste') result = global.chiste.getRandom()
            if (command == 'reto') result = global.bucin.getRandom()
            if (command == 'verdad') result = global.verdad.getRandom()
        }
        
        return m.reply(`╭┄〔 *${wm}* 〕┄⊱\n┊\n✨ ${result}\n┊\n*╰━━━⊰ 𓃠 ${vs} ⊱━━━━დ*`)
    }

    // --- [ 2. أمر الحكم والفلسفة: frases ] ---
    if (command == 'frases') {
        let json = global.asmaulhusna
        if (!args[0] || isNaN(args[0])) {
            return m.reply(`📖 *اكتشف حكم العظماء*\nاستخدم: \`${usedPrefix + command} [رقم من 1 إلى 99]\``)
        }
        let index = parseInt(args[0]) - 1
        if (!json[index]) throw '❌ هذا الرقم غير موجود!'
        let { latin, arabic, translation_id, translation_en } = json[index]
        return m.reply(`🏛️ *المؤلف:* ${latin}\n📜 *الحكمة:* _${arabic}_\n\n🧐 *التحليل:* ${translation_id}\n💡 *خلاصة:* ${translation_en}`)
    }

    // --- [ 3. لعبة سوبا دي ليتراس (Sopa de Letras) ] ---
    if (/^(buscarpalabra|sopa|soup|wordsearch|spdeletras)$/i.test(command)) {
        if (intentos === 0) {
            userSP = m.sender.split('@')[0]
            await conn.reply(m.chat, `*@${userSP} تم تسجيلك في اللعبة!* ✅`, m, { mentions: [m.sender] })
            
            // إعداد اللعبة
            const LADO = 16
            let sopaDeLetras = Array.from({ length: LADO }, () => new Array(LADO))
            const PALABRA = global.sopaPalabrasList.getRandom()
            
            let filaInicial, columnaInicial, palabraAgregada = false
            const DIRECCIONES = ['horizontal', 'vertical', 'diagonalDerecha', 'diagonalIzquierda']
            const DIRECCION = DIRECCIONES.getRandom()

            while (!palabraAgregada) {
                filaInicial = Math.floor(Math.random() * LADO)
                columnaInicial = Math.floor(Math.random() * LADO)
                let palabraEntra = true
                for (let i = 0; i < PALABRA.length; i++) {
                    if (DIRECCION === 'horizontal' && columnaInicial + i >= LADO) { palabraEntra = false; break }
                    else if (DIRECCION === 'vertical' && filaInicial + i >= LADO) { palabraEntra = false; break }
                    else if (DIRECCION === 'diagonalDerecha' && (filaInicial + i >= LADO || columnaInicial + i >= LADO)) { palabraEntra = false; break }
                    else if (DIRECCION === 'diagonalIzquierda' && (filaInicial + i >= LADO || columnaInicial - i < 0)) { palabraEntra = false; break }
                }

                if (palabraEntra) {
                    for (let i = 0; i < PALABRA.length; i++) {
                        let f = filaInicial + (DIRECCION.includes('vertical') || DIRECCION.includes('diagonal') ? i : 0)
                        let c = columnaInicial + (DIRECCION === 'horizontal' || DIRECCION === 'diagonalDerecha' ? i : DIRECCION === 'diagonalIzquierda' ? -i : 0)
                        sopaDeLetras[f][c] = PALABRA.charAt(i)
                    }
                    palabraAgregada = true
                }
            }

            // تصميم المصفوفة
            const LETRAS_POSIBLES = 'ⒶⒷⒸⒹⒺⒻⒼⒽⒾⒿⓀⓁⓜⓃⓄⓅⓆⓇⓈⓉⓊⓋⓌⓍⓎⓏ'
            const numerosUni = ['⓿', '❶', '❷', '❸', '❹', '❺', '❻', '❼', '❽', '❾', '❿', '⓫', '⓬', '⓭', '⓮', '⓯', '⓰', '⓱', '⓲', '⓳', '⓴']
            let grid = '     ' + [...Array(LADO).keys()].map(n => numerosUni[n]).join(' ') + '\n'
            for (let i = 0; i < LADO; i++) {
                grid += numerosUni[i] + ' '
                for (let j = 0; j < LADO; j++) {
                    grid += (sopaDeLetras[i][j] ? sopaDeLetras[i][j] : LETRAS_POSIBLES.charAt(Math.floor(Math.random() * 26))) + ' '
                }
                grid += '\n'
            }
            grid = grid.replace(/[a-zA-Z]/g, (l) => LETRAS_POSIBLES[l.toUpperCase().charCodeAt(0) - 65] || l)

            await m.reply(`🔠 *SOPA DE LETRAS*\n*الكلمة:* \`\`\`"${PALABRA}"\`\`\`\nلديك 3 دقائق!\nاكتب رقم الصف والعمود لأول حرف.\nمثال: \`${usedPrefix + command} 28\``)
            await m.reply(`🔠 *${PALABRA.split('').join(' ')}* 🔠\n\n` + grid)
            
            // حفظ حالة اللعبة
            fila = filaInicial; columna = columnaInicial; sopaNube = grid; sopaPalabra = PALABRA; 
            sopaDir = DIRECCION; intentos = 3; cambioLetra = DIRECCION

            // مؤقت النهاية (3 دقائق)
            setTimeout(async () => {
                if (intentos !== 0) {
                    await conn.reply(m.chat, `*انتهى الوقت!* 😧\nالكلمة كانت في الصف ${fila} والعمود ${columna}`, m)
                    intentos = 0; userSP = null
                }
            }, 3 * 60 * 1000)

        } else {
            // التحقق من الإجابة
            if (userSP != m.sender.split('@')[0]) return m.reply(`⚠️ شخص آخر يلعب الآن!`)
            if (`${fila}${columna}` == text.trim()) {
                let reward = sopaPalabra.length > 11 ? 32 : sopaPalabra.length > 8 ? 24 : 8
                global.db.data.users[m.sender].limit += reward
                await m.reply(`🎊 *مبروك!* فزت بـ ${reward} ماسة 💎\nالكلمة كانت في الصف ${fila} والعمود ${columna}`)
                intentos = 0; userSP = null
            } else {
                intentos--
                if (intentos === 0) {
                    await m.reply(`🫡 *خسرت!* الإجابة الصحيحة: الصف ${fila} العمود ${columna}`)
                    userSP = null
                } else {
                    await m.reply(`❌ خطأ! تبقى لك ${intentos} محاولات.\n${intentos === 1 ? `💡 تلميح: الاتجاه هو ${sopaDir}` : ''}`)
                }
            }
        }
    }
}

handler.command = ['piropo', 'chiste', 'reto', 'verdad', 'frases', 'sopa', 'buscarpalabra']
export default handler

// --- [ مصفوفات البيانات الضخمة ] ---
Array.prototype.getRandom = function() { return this[Math.floor(Math.random() * this.length)] }

global.piropo = [ "Me gustaría ser papel para poder envolver ese bombón.", "Eres como wifi sin contraseña...", /* ... بقية الـ 23 التي أرسلتها ... */ ]
global.chiste = [ "¿Cuál es el último animal que subió al arca de Noé? El del-fin.", /* ... بقية الـ 19 التي أرسلتها ... */ ]
global.bucin = [ "Pasa el pack de una hormiga", "Dile a tu crush que la amas", /* ... بقية الـ 85 التي أرسلتها ... */ ]
global.verdad = [ "¿cual es tu mas grande miedo?", "¿Alguna vez has robado?", /* ... بقية الـ 110 التي أرسلتها ... */ ]

global.sopaPalabrasList = [ 'ALGORITMOS', 'ANDROID', 'ANIME', 'ARQUITECTO', 'YOUTUBE', 'FORTNITE', 'VALORANT', 'MEXICO', 'VENEZUELA', 'INFLACION', 'NASA', 'SPIDERMAN' /* ... أضف هنا كل الكلمات التي أرسلتها ... */ ]

global.asmaulhusna = [
{ index: 1, latin: 'John Maxwell', arabic: 'En la vida algunas veces se gana, otras veces se aprende.', translation_id: 'Hay que aprender de esos momentos...', translation_en: 'No importa cómo caes.' },
/* ... أضف هنا الـ 99 حكمة التي أرسلتها ... */
]
global.asmaulhusna = [
{
index: 1,
latin: '🔥 *المصدر:* *إمبراطور الجحيم*',
arabic: '💐 *الحكمة:* _العدالة الحقيقية لا تتحقق إلا بمحو الضعفاء، فالكون لا يحترم إلا القوة._',
translation_id: '💐 *الفلسفة:* غوكو بلاك لا يرى في الضعف فضيلة، بل يراه خطيئة يجب تطهيرها لبناء عالم مثالي.',
translation_en: 'قوة البوت ليست للعب، بل للسيطرة.'
},
{
index: 2,
latin: '🔥 *المصدر:* *غوكو بلاك*',
arabic: '💐 *الحكمة:* _الدموع هي سلاح العاجزين، أما الدماء فهي لغة المنتصرين التي يكتب بها التاريخ._',
translation_id: '💐 *الفلسفة:* التاريخ لا يكتبه الباكون، بل أولئك الذين لديهم الشجاعة لإحداث التغيير الجذري.',
translation_en: 'كن قوياً أو تنحى جانباً.'
},
{
index: 3,
latin: '🔥 *المصدر:* *الوعي المظلم*',
arabic: '💐 *الحكمة:* _الخيانة ليست دائماً سقوطاً، أحياناً تكون هي الطريق الوحيد للتخلص من الأغلال التي تقيدك._',
translation_id: '💐 *الفلسفة:* التمرد على القوانين العقيمة هو أول خطوة نحو الألوهية والسيادة المطلقة.',
translation_en: 'القيود صُنعت لكي تُحطم.'
},
{
index: 4,
latin: '🔥 *المصدر:* *نصل الجحيم*',
arabic: '💐 *الحكمة:* _لا تطلب الرحمة من عدو أقسم على إبادتك، بل اجعله يندم لأنه تجرأ على النظر في عينيك._',
translation_id: '💐 *الفلسفة:* الكرامة والهيبة لا تأتي من التسامح، بل من فرض الاحترام بالقوة الردعية.',
translation_en: 'الندم هو كل ما سيبقى لأعدائك.'
},
{
index: 5,
latin: '🔥 *المصدر:* *غوكو بلاك*',
arabic: '💐 *الحكمة:* _جمال الورود يكمن في شوكها، وجمال القوة يكمن في قدرتها على التدمير لإعادة البناء._',
translation_id: '💐 *الفلسفة:* التطهير ضروري لخلق الجمال؛ لا يمكن بناء قصر على أنقاض مهترئة.',
translation_en: 'امسح الماضي لتبني المستقبل.'
},
{
index: 6,
latin: '🔥 *المصدر:* *إمبراطور الظلام*',
arabic: '💐 *الحكمة:* _الصمت أمام الإهانة ليس صبراً، بل هو هدوء ما قبل العاصفة التي ستقتلع جذور من تجرأ عليك._',
translation_id: '💐 *الفلسفة:* الهيبة صمت غامض، والانتقام هو فعل حتمي لا مفر منه.',
translation_en: 'احذر من هدوء غوكو بلاك.'
},
{
index: 7,
latin: '🔥 *المصدر:* *فلسفة القوة*',
arabic: '💐 *الحكمة:* _البشر يخطئون، والآلهة تعاقب، وأنا هنا لأقوم بالدورين معاً لضمان كمال هذا الكون._',
translation_id: '💐 *الفلسفة:* تجسيد المطلق في العقاب والثواب هو جوهر سلطة إمبراطور الجحيم.',
translation_en: 'أنا الحكم وأنا الجلاد.'
},
{
index: 8,
latin: '🔥 *المصدر:* *غوكو بلاك*',
arabic: '💐 *الحكمة:* _الخوف هو الرداء الذي يرتديه الفاشلون، أما العظمة فهي تاج لا يرتديه إلا من داس على جراح قلبه._',
translation_id: '💐 *الفلسفة:* الألم هو الوقود الذي يحول الكائن العادي إلى أسطورة خالدة.',
translation_en: 'الألم يصنع الأساطير.'
}
]
