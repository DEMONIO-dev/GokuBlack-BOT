import fetch from 'node-fetch'
import fs from 'fs'

const fantasyAddPath = './fantasyAdd.json'
let fantasyAddData = []

let handler = async (m, { command, usedPrefix, conn, text }) => {
    // رسالة المساعدة المعربة
    const helpMessage = `
> *🎴 نظام إضافة شخصيات الفانتزي*

_يسمح لك هذا الأمر بإضافة شخصيات جديدة لقاعدة بيانات البوت._

*💡 الاستخدام:*
\`${usedPrefix + command}\` الرابط + الاسم + المصدر + الوصف + الفئة + النوع

*⚙️ البارامترات:*
\`الرابط:\` » رابط الصورة (يجب أن يبدأ بـ 'https://telegra.ph/file/').
\`الاسم:\` » اسم الشخصية أو الأنمي.
\`المصدر:\` » اسم الأنمي، السلسلة، أو الفيلم.
\`الوصف:\` » وصف قصير للشخصية.
\`الفئة:\` » ندرة الشخصية (عادي، غير عادي، نادر، ملحمي، أسطوري، مقدس، خارق، أو متسامي).
\`النوع:\` » تصنيفات الشخصية، مفصولة بـ (/) مثل: أكشن / مغامرة.

*📝 مثال:*
\`${usedPrefix + command}\` https://telegra.ph/file/abcd1234.jpg + سون غوكو + دراغون بول + بطل السايان الأقوى + أسطوري + أكشن / قوة
`.trim()

    if (!text) return conn.reply(m.chat, helpMessage, m)

    try {
        if (fs.existsSync(fantasyAddPath)) {
            const data = fs.readFileSync(fantasyAddPath, 'utf8')
            fantasyAddData = JSON.parse(data)
        }

        const [url, name, desp, info, classInput, typeInput] = text.split('+').map((item) => item.trim())
        
        if (!url || !name || !desp || !info || !classInput || !typeInput) {
            return conn.reply(m.chat, '> *⚠️ بيانات ناقصة!* تأكد من ملء جميع المتطلبات وفصلها بـ (+).', m)
        }

        if (!url.startsWith('https://telegra.ph/file/')) {
            return conn.reply(m.chat, '> *❌ رابط غير صالح!* استخدم رابطاً من تليغراف.', m)
        }

        // تعريب الرتب وفحصها
        const validClasses = ['عادي', 'غير عادي', 'نادر', 'ملحمي', 'أسطوري', 'مقدس', 'خارق', 'متسامي']
        const formattedClass = classInput.trim()

        if (!validClasses.includes(formattedClass)) {
            return conn.reply(m.chat, `> *❌ فئة غير صالحة!* اختر من القائمة:\n\n\`${validClasses.join(', ')}\``, m)
        }

        const formattedName = name.replace(/\b\w/g, (c) => c.toUpperCase())
        const formattedType = typeInput.split(/[:;/]/).map((item) => item.trim()).join(', ')

        // نظام تسعير عشوائي بناءً على الفئة
        let price
        const prices = {
            'عادي': [100, 200], 'غير عادي': [300, 500], 'نادر': [600, 700],
            'ملحمي': [800, 1500], 'أسطوري': [1600, 3000], 'مقدس': [3100, 9999],
            'خارق': [10000, 30000], 'متسامي': [30000, 999999]
        }
        const [min, max] = prices[formattedClass]
        price = Math.floor(Math.random() * (max - min + 1) + min)

        const codigoImagen = generarCodigo()

        fantasyAddData.push({
            index: true,
            url,
            name: formattedName,
            desp,
            info: info.replace(/"/g, "'"),
            class: formattedClass,
            type: formattedType,
            price,
            code: codigoImagen
        })

        fs.writeFileSync(fantasyAddPath, JSON.stringify(fantasyAddData, null, 2), 'utf8')

        const reply = await conn.reply(
            m.chat,
            `> *✅ تمت إضافة الشخصية بنجاح!*\n\n*الاسم:* ${formattedName}\n*الفئة:* ${formattedClass}\n*السعر التقديري:* ${price}\n*الكود:* ${codigoImagen}\n\nرد على هذه الرسالة بكلمة "ارسال" أو "👍" لإرسال الشخصية للمطور ليتم اعتمادها في البوت.`,
            m
        )

        handler.before = async function (m, { conn }) {
            if (m.quoted && m.quoted.id === reply.id && ['ارسال', 'إرسال', '👍'].includes(m.text.toLowerCase())) {
                const databaseFantasyAdd = Buffer.from(JSON.stringify(fantasyAddData, null, 2), 'utf-8')
                // تم توجيه الطلبات إليك يا DEMONIO (كمطور)
                await conn.reply(
                    '212xxxxxxxx@s.whatsapp.net', // استبدل برقمك الخاص
                    `*طلب إضافة شخصية جديدة من @${m.sender.split('@')[0]} لـ GOKU BLACK BOT MD*`,
                    null,
                    { mentions: [m.sender] }
                )
                await conn.sendMessage(
                    '212xxxxxxxx@s.whatsapp.net', // استبدل برقمك الخاص
                    { document: databaseFantasyAdd, mimetype: 'application/json', fileName: `fantasyAdd_${m.sender}.json` },
                    { quoted: m }
                )
                await conn.reply(m.chat, '✅ تم إرسال ملف الشخصية للمطور للمراجعة. استمر في الإبداع!', m)
            }
        }
    } catch (error) {
        console.error(error)
        conn.reply(m.chat, '❌ حدث خطأ أثناء معالجة الطلب!', m)
    }
}

function generarCodigo() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#@%'
    let code = ''
    for (let i = 0; i < 6; i++) code += chars.charAt(Math.floor(Math.random() * chars.length))
    return code
}

handler.command = /^(fantasyadd|fyadd|إضافة_شخصية|اضافه_شخصيه)$/i
handler.owner = true // جعلته للمالك فقط لحماية قاعدة البيانات

export default handler
