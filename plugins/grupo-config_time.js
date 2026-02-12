/* كود معرب ومطور لـ GOKU BLACK BOT MD */

let handler = async (m, {conn, isAdmin, isOwner, args, usedPrefix, command}) => {
    try {
        // التحقق من الصلاحيات
        if (!(isAdmin || isOwner)) {
            return m.reply('🌑 *تنبيه:* هذا الأمر للقادة فقط، لا يحق للفانين التلاعب بالزمن.')
        }

        // تحديد الحالة: فتح أم غلق
        let isClose = {
            'open': 'not_announcement',
            'abrir': 'not_announcement',
            'فتح': 'not_announcement',
            'on': 'not_announcement',
            '1': 'not_announcement',
            'close': 'announcement',
            'cerrar': 'announcement',
            'غلق': 'announcement',
            'off': 'announcement',
            '0': 'announcement'
        }[args[0] || '']

        if (isClose === undefined) {
            let caption = `🌑 *تنسيق خاطئ يا فاني!* استخدم الأمر كالتالي:

🔥 *لفتح الجروب بعد وقت محدد:*
➥ \`${usedPrefix + command} فتح 1\` (لفتحه بعد ساعة)

❄️ *لغلق الجروب بعد وقت محدد:*
➥ \`${usedPrefix + command} غلق 1\` (لغلقه بعد ساعة)

*ملاحظة:* الرقم يمثل عدد الساعات (1، 2، 3، حتى 24 ساعة).`
            
            return m.reply(caption)
        }

        // حساب الوقت (ساعة واحدة = 3600000 مللي ثانية)
        let hours = parseInt(args[1])
        if (!hours || isNaN(hours)) throw `🌑 حدد عدد الساعات بعد كلمة (فتح/غلق).`
        
        let timeoutset = 3600000 * hours 

        await conn.groupSettingUpdate(m.chat, isClose).then(async (_) => {
            m.reply(`⚖️ *حكم إمبراطور الجحيم:*
            
📍 *الحالة الآن:* ${isClose == 'announcement' ? '🔒 غلق الجروب' : '🔓 فتح الجروب'}
⏳ *المؤقت:* سيتم ${isClose == 'announcement' ? 'إعادة فتح' : 'إعادة غلق'} الجروب تلقائياً بعد *${hours}* ساعة/ساعات.

*الوقت المتبقي:* ${clockString(timeoutset)}`)
        })

        // تنفيذ الإجراء التلقائي بعد انتهاء الوقت
        if (args[1]) {
            setTimeout(async () => {
                let reverseAction = isClose == 'announcement' ? 'not_announcement' : 'announcement'
                await conn.groupSettingUpdate(m.chat, reverseAction).then(async (_) => {
                    conn.reply(m.chat, `🔔 *تنبيه الجحيم:* انتهى الوقت المحدد! تم ${reverseAction == 'not_announcement' ? '🔓 فتح' : '🔒 غلق'} الجروب الآن تلقائياً.`)
                })
            }, timeoutset)
        }

    } catch (e) {
        m.reply(`❌ حدث خطأ في تلاعب الزمن.`)
        console.log(e)
    }
}

handler.command = /^(grouptime|gctime|grupotiempo|وقت_الجروب|توقيت)$/i
handler.botAdmin = true
handler.group = true
handler.admin = true

export default handler

function clockString(ms) {
    let h = Math.floor(ms / 3600000)
    let m = Math.floor(ms / 60000) % 60
    let s = Math.floor(ms / 1000) % 60
    return [h, m, s].map((v) => v.toString().padStart(2, 0)).join(':')
}
