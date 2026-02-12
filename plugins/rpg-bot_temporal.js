let linkRegex = /chat.whatsapp.com\/([0-9A-Za-z]{20,24})/i
import fetch from 'node-fetch'

let handler = async (m, { conn, args, text, usedPrefix, command, isPrems, isOwner, isROwner }) => {
    let user = global.db.data.users[m.sender]
    
    // إعدادات الرسائل المعربة
    let msg_restricted = `⚠️ *عذراً يا ${conn.getName(m.sender)}، المطور قام بتقييد هذه الميزة حالياً.*\nيرجى المحاولة لاحقاً أو استخدام نظام البوت الفرعي (Sub-Bot).`
    let msg_example = `💡 *مثال على الاستخدام:*\n\n*${usedPrefix + command}* [رابط المجموعة] [عدد التوكن]\n\n*مثال:* \n${usedPrefix + command} https://chat.whatsapp.com/L1abc... 3\n\n*ملاحظة:* 3 توكن 🪙 = 30 دقيقة من تواجد البوت.`
    let msg_no_tokens = `🪙 *ليس لديك ما يكفي من التوكن!* \n\nيمكنك شراء المزيد باستخدام الأمر:\n*${usedPrefix}buy joincount 3*`
    let msg_invalid_link = `❌ *رابط غير صالح!* يرجى التأكد من إرسال رابط مجموعة واتساب صحيح.`
    let msg_min_tokens = `⚠️ *الحد الأدنى هو 3 توكن* لكي ينضم GOKU BLACK BOT إلى مجموعتك.`
    let msg_max_tokens = `⚠️ *الحد الأقصى المسموح به حالياً هو 3 توكن* لكل طلب انضمام.`
    let msg_joined = `✅ *تم بنجاح!* انضم GOKU BLACK BOT إلى المجموعة.`

    try {
        // فحص ما إذا كانت الميزة مفعلة في الإعدادات
        if (!global.db.data.settings[conn.user.jid].temporal && !isOwner) return await conn.reply(m.chat, msg_restricted, m)

        // التحقق من المدخلات
        if (!args[0]) return await conn.reply(m.chat, msg_example, m)
        let [_, code] = args[0].match(linkRegex) || []
        if (!code) return await conn.reply(m.chat, msg_invalid_link, m)
        
        if (!args[1] || isNaN(args[1])) return await conn.reply(m.chat, `⚠️ *يرجى تحديد عدد التوكن (مثلاً: 3).*`, m)
        let tokens = parseInt(args[1])

        if (!(isOwner || isROwner)) {
            if (user.joincount < tokens) return await conn.reply(m.chat, msg_no_tokens, m)
            if (tokens < 3) return await conn.reply(m.chat, msg_min_tokens, m)
            if (tokens > 3) return await conn.reply(m.chat, msg_max_tokens, m)
        }

        // محاولة الانضمام
        await delay(2000)
        let res = await conn.groupAcceptInvite(code)
        
        // خصم التوكن وحساب الوقت (10 دقائق لكل توكن)
        user.joincount -= tokens
        let expirationTime = 600000 * tokens 
        let now = new Date() * 1
        
        if (now < global.db.data.chats[res].expired) global.db.data.chats[res].expired += expirationTime
        else global.db.data.chats[res].expired = now + expirationTime

        await conn.reply(m.chat, msg_joined, m)

        // رسالة ترحيب داخل المجموعة الجديدة
        await conn.reply(
            res,
            `✅ *مرحباً بكم! أنا GOKU BLACK BOT MD*\nلقد تم تفعيلي هنا بشكل مؤقت بواسطة: @${m.sender.split('@')[0]}\n\n⏱️ *سأغادر تلقائياً بعد:* \n${msToDate(global.db.data.chats[res].expired - now)}\n\nاستخدموا أمر *${usedPrefix}menu* لرؤية قائمة الأوامر.\n\n⚠️ *تنبيه:* إذا تم طردي من قبل المشرفين، لن أتمكن من العودة مرة أخرى حتى لو كان لديك توكن.`,
            m,
            { contextInfo: { mentionedJid: [m.sender] } }
        )

    } catch (e) {
        await conn.reply(
            m.chat,
            `❌ *فشل الانضمام! الأسباب المحتملة:*\n- الرابط تالف أو منتهي الصلاحية.\n- البوت مطرود سابقاً من هذه المجموعة.\n- المجموعة مكتملة العدد.`,
            m
        )
        console.log(e)
    }
}

handler.help = ['temporal']
handler.command = ['bottemporal', 'botemporal', 'addbot', 'انضم', 'ادخل']
handler.register = true

export default handler

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

function msToDate(ms) {
    let days = Math.floor(ms / (24 * 60 * 60 * 1000))
    let daysms = ms % (24 * 60 * 60 * 1000)
    let hours = Math.floor(daysms / (60 * 60 * 1000))
    let hoursms = ms % (60 * 60 * 1000)
    let minutes = Math.floor(hoursms / (60 * 1000))
    let minutesms = ms % (60 * 1000)
    let sec = Math.floor(minutesms / 1000)
    return `*${days} يوم* ، *${hours} ساعة* ، *${minutes} دقيقة* و *${sec} ثانية*`
}
