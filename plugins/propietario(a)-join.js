let linkRegex = /chat.whatsapp.com\/([0-9A-Za-z]{20,24})/i

let handler = async (m, {conn, text, isOwner}) => {
    let link = (m.quoted ? (m.quoted.text ? m.quoted.text : text) : text) || text
    let [_, code] = link.match(linkRegex) || []
    
    // التحقق من وجود الرابط
    if (!code) throw `*⚠️ يرجى إدخال رابط مجموعة واتساب صحيح.*\n\n*مثال:*\n#unete https://chat.whatsapp.com/إسم-المجموعة 1 hora`

    const botConfig = global.db.data.users[conn.user.jid] || {}
    // استخراج الوقت والوحدة (دقيقة، ساعة، يوم)
    const timeMatch = text.match(/(\d+)\s*(minuto|hora|día|dias|دقيقة|ساعة|يوم)/i)
    let time, unit

    if (botConfig.prestar === false && isOwner) {
        time = 1 
        unit = 'يوم'
    } else {
        time = timeMatch ? parseInt(timeMatch[1]) : 60 // افتراضياً ساعة واحدة
        unit = timeMatch ? timeMatch[2].toLowerCase() : 'minuto'
    }

    // تحويل الوقت إلى ميلي ثانية
    let timeInMs
    if (unit.includes('minuto') || unit.includes('دقيقة')) {
        timeInMs = time * 60 * 1000
    } else if (unit.includes('hora') || unit.includes('ساعة')) {
        timeInMs = time * 60 * 60 * 1000
    } else if (unit.includes('día') || unit.includes('dias') || unit.includes('يوم')) {
        timeInMs = time * 24 * 60 * 60 * 1000
    }

    // حالة طلب الانضمام (للمستخدمين العاديين إذا كان النظام مغلقاً)
    if (botConfig.prestar === false && !isOwner) {
        global.db.data.pendingApprovals = global.db.data.pendingApprovals || {}
        global.db.data.pendingApprovals[code] = {sender: m.sender, timeInMs}
        
        await m.reply(`*✅ تم إرسال طلبك إلى المطور DEMONIO.*\n\n⚠️ *سيتم تقييم مجموعتك وقرار دخول GOKU BLACK BOT MD يعود للمطور فقط.*\n\n💌 *قد يستغرق الرد ساعات، يرجى الصبر.*`)

        const devs = global.owner.filter(([number, _, isDeveloper]) => isDeveloper).map(([number]) => number + '@s.whatsapp.net')
        for (let jid of devs) {
            await conn.sendMessage(jid, {
                text: `*📧 طلب انضمام جديد*\n\n*👤 المستخدم:* wa.me/${m.sender.split('@')[0]}\n*🔗 الرابط:* ${link}\n*⏳ الوقت:* ${time} ${unit}`
            }, {quoted: m})
        }
        return
    }

    // الدخول المباشر (للمطور أو إذا كان النظام مفتوحاً)
    if (botConfig.prestar === true || isOwner) {
        if (!isOwner) {
            const user = global.db.data.users[m.sender]
            const costPerHour = 5 // تكلفة الساعة بالألماس
            const cost = Math.ceil((timeInMs / (60 * 60 * 1000)) * costPerHour)
            
            if (user.limit < cost) return m.reply(`*❌ ليس لديك ألماس كافٍ. تحتاج ${cost} ألماس للدخول.*`)
            user.limit -= cost
            await m.reply(`*⏳ انتظر 3 ثوانٍ، جاري الدخول...*\n\n> *تم خصم ${cost} ألماس من رصيدك.*`)
        }

        let res
        try {
            res = await conn.groupAcceptInvite(code)
        } catch (error) {
            return m.reply('*❌ فشل الانضمام. تأكد من أن الرابط يعمل أو أن البوت لم يتم طرده سابقاً.*')
        }

        await new Promise((resolve) => setTimeout(resolve, 3000))
        
        // رسالة الترحيب داخل المجموعة
        const groupMetadata = await conn.groupMetadata(res)
        const senderNumber = m.sender.split('@')[0]
        let welcomeMsg = `*أهلاً بالجميع 👋🏻*\n\nأنا *GOKU BLACK BOT MD*، تمت دعوتي بواسطة @${senderNumber}.\n\n*استخدم #help لرؤية الأوامر.*\n\n*⚠️ سأغادر تلقائياً بعد:* ${time} ${unit}.`
        
        await conn.reply(res, welcomeMsg, null, { mentions: [m.sender] })

        // ضبط وقت الانتهاء
        global.db.data.chats[res] = global.db.data.chats[res] || {}
        global.db.data.chats[res].expired = +new Date() + timeInMs
        
        await m.reply(`*✅ انضم GOKU BLACK BOT MD بنجاح!*`)
    }
}

handler.help = ['join']
handler.tags = ['owner']
handler.command = /^(unete|join|انضم|ادخل)$/i
handler.register = true

export default handler
