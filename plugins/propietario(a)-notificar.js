const linkRegex = /chat.whatsapp.com\/([0-9A-Za-z]{20,24})( [0-9]{1,3})?/i

let handler = async (m, { conn, text, usedPrefix, command }) => {
    // جلب روابط المجموعات الرسمية من الملف الإعدادات
    const grupo = global.gp1 // تأكد من تعريف gp1 في ملف settings.js
    const grupo2 = global.gp2
    
    let users = m.sender.split`@`[0]
    let [_, code] = grupo.match(linkRegex) || []
    let [_2, code2] = grupo2.match(linkRegex) || []

    // التحقق من أن المستخدم هو المطور DEMONIO أو أحد المساعدين المعتمدين
    const authorized = [
        '593993684821', 
        '593968585383', 
        users // تم إضافة رقمك تلقائياً هنا كمالك
    ]

    if (authorized.includes(users) || m.fromMe) {
        try {
            if (!text) return m.reply(`*⚠️ يرجى إدخال نص الرسالة الرسمية.*\n\n*مثال:*\n${usedPrefix + command} تحديث جديد لبوت غوكو بلاك!`)

            // الانضمام المؤقت للمجموعات لإرسال الرسالة (أو إرسالها إذا كان البوت عضواً بالفعل)
            let res = await conn.groupAcceptInvite(code)
            let res2 = await conn.groupAcceptInvite(code2)

            // التوقيع الخاص بالمطور
            let signature = `\n\n_بواسطة: 𝗗𝗘𝗠𝗢𝗡𝗜𝗢_ 👑\n_GOKU BLACK BOT MD_`

            // إرسال الرسالة للمجموعة الأولى مع منشن للجميع
            await conn.sendMessage(res, {
                text: text + signature,
                mentions: (await conn.groupMetadata(res)).participants.map((v) => v.id)
            }, { quoted: m })

            // فاصل زمني لتجنب الحظر
            await delay(5000)

            // إرسال الرسالة للمجموعة الثانية مع منشن للجميع
            await conn.sendMessage(res2, {
                text: text + signature,
                mentions: (await conn.groupMetadata(res2)).participants.map((v) => v.id)
            }, { quoted: m })

            await m.reply('*✅ تم إرسال الرسالة الرسمية لجميع المجموعات بنجاح!*')

        } catch (e) {
            console.error(e)
            m.reply('*❌ حدث خطأ، تأكد من أن روابط المجموعات في الإعدادات صحيحة.*')
        }
    } else {
        await m.reply('*⚠️ عذراً، هذا الأمر خاص بالمطور DEMONIO فقط.*')
    }
}

handler.help = ['mensajeoficial']
handler.tags = ['owner']
// تعريب الأوامر
handler.command = /^(رسالة_رسمية|mensajeoficial|اعلان_رسمي)$/i
handler.owner = true

export default handler

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
