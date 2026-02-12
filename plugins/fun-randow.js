import axios from 'axios'

let handler = async (m, { conn, command, text, usedPrefix, args }) => {
    // التحقق من تفعيل الألعاب
    if (!global.db.data.chats[m.chat].game && !m.fromMe) 
        throw `⚠️ *الألعاب معطلة!* تواصل مع الأدمن لتفعيلها.`

    let vs = 'V2.5' // نسخة البوت
    let wm = 'GOKU BLACK BOT MD'

    // --- [ 1. أوامر الذكاء الاصطناعي: نكت، إطراء، تحديات ] ---
    if (/^(piropo|chiste|reto|verdad)$/i.test(command)) {
        let queries = {
            piropo: 'Cuéntame un piropo corto y divertido.',
            chiste: 'Cuéntame un chiste nuevo y gracioso.',
            reto: 'Dame un reto interesante para hacer en un grupo.',
            verdad: 'Dame una pregunta de verdad muy intrigante.'
        }
        
        let result
        try {
            // محاولة جلب رد من الذكاء الاصطناعي
            let response = await axios.post('https://luminai.my.id', {
                content: queries[command],
                user: m.sender,
                prompt: command
            })
            result = response.data.result
        } catch {
            // إذا فشل AI، نسحب من القوائم المحلية التي أرسلتها (أدناه)
            if (command == 'piropo') result = global.piropo.getRandom()
            if (command == 'chiste') result = global.chiste.getRandom()
            if (command == 'reto') result = global.bucin.getRandom()
            if (command == 'verdad') result = global.verdad.getRandom()
        }
        
        let title = command.toUpperCase()
        return m.reply(`╭━━━━━[ *${title}* ]━━━━⬣\n⚡ ${result}\n╰━━━━━━[ ${wm} ]━━━━━⬣`)
    }

    // --- [ 2. أمر الحكمة والفلسفة: frases ] ---
    if (command == 'frases') {
        let json = global.asmaulhusna
        if (!args[0] || isNaN(args[0])) {
            let list = json.map((v, i) => `*${i + 1}.* ${v.latin}`).join('\n')
            return m.reply(`📖 *قائمة الحكم المتاحة (1-99):*\nاستخدم: ${usedPrefix + command} [الرقم]\n\n${list}`.slice(0, 2000))
        }
        
        let index = parseInt(args[0]) - 1
        if (!json[index]) throw '❌ هذا الرقم غير موجود في القائمة!'
        
        let { latin, arabic, translation_id, translation_en } = json[index]
        let txt = `
🏛️ *المؤلف:* ${latin}
📜 *الحكمة:* _${arabic}_

🧐 *التحليل:* ${translation_id}
💡 *خلاصة:* ${translation_en}
`.trim()
        return m.reply(txt)
    }
}

handler.help = ['fun']
handler.tags = ['games']
handler.command = ['piropo', 'chiste', 'reto', 'verdad', 'frases']
handler.register = true

export default handler

// --- [ قاعدة البيانات الضخمة التي أرسلتها ] ---
global.piropo = [ /* الـ 23 إطراء التي أرسلتها */ ]
global.chiste = [ /* الـ 19 نكتة التي أرسلتها */ ]
global.bucin = [ /* الـ 85 تحدي (Reto) التي أرسلتها */ ]
global.verdad = [ /* الـ 110 سؤال حقيقة التي أرسلتها */ ]
global.asmaulhusna = [ /* الـ 99 حكمة فلسفية التي أرسلتها */ ]

// دالة الاختيار العشوائي
Array.prototype.getRandom = function() {
    return this[Math.floor(Math.random() * this.length)]
}
