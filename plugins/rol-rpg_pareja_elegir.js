let { areJidsSameUser } = (await import(global.baileys)).default
let toM = (a) => '@' + a.split('@')[0]

let handler = async (m, { conn, usedPrefix, command, text, participants, groupMetadata }) => {
    let fkontak = {
        key: { participant: '0@s.whatsapp.net', remoteJid: 'status@broadcast', fromMe: false, id: 'GOKU_BLACK_PROPOSE' },
        message: {
            contactMessage: {
                vcard: `BEGIN:VCARD\nVERSION:3.0\nN:Sy;GOKU BLACK;;;\nFN:GOKU BLACK\nitem1.TEL;waid=${m.sender.split('@')[0]}:${m.sender.split('@')[0]}\nitem1.X-ABLabel:Ponsel\nEND:VCARD`
            }
        },
        participant: '0@s.whatsapp.net'
    }

    // --- 1. قسم اختيار زوجة عشوائية (Future Relation) ---
    if (command == 'futurarelacion' || command == 'زوجني') {
        let ps = groupMetadata.participants.map((v) => v.id)
        let a = ps.getRandom()
        let b
        do b = ps.getRandom()
        while (b === a)

        let caption = `💗 *شريك المستقبل المتوقع* 💗\n\n @${a.split('@')[0]} 💞 @${b.split('@')[0]}\n\n💌 *رسالة الحب:* \n*_${ktnmbk.getRandom()}_*`
        return await conn.reply(m.chat, caption, m, { mentions: [a, b] })
    }

    // --- 2. قسم طلب الزواج (Propose) ---
    let who = m.mentionedJid && m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : null

    if (!who) return await conn.reply(m.chat, `*⚠️ منشن الشخص الذي تريد التقدم لخطبته!*\n\nمثال: ${usedPrefix + command} @منشن`, fkontak, m)

    if (who === m.sender) return await conn.reply(m.chat, `*❌ لا يمكنك خطبة نفسك!*`, fkontak, m)
    if (who === conn.user.jid) return await conn.reply(m.chat, `*❌ أنا بوت، ابحث عن بشر مثلك!*`, fkontak, m)

    let user = global.db.data.users[who]
    if (typeof user == 'undefined') return await conn.reply(m.chat, `*❌ هذا الشخص غير مسجل في قاعدة بياناتي.*`, fkontak, m)

    let pacar = global.db.data.users[who].pasangan
    let spac = global.db.data.users[m.sender].pasangan

    // التحقق من الخيانة (إذا كان المستخدم متزوجاً بالفعل)
    if (spac != '' && global.db.data.users[spac] && global.db.data.users[spac].pasangan == m.sender) {
        let زوجك = await conn.getName(spac)
        return await conn.reply(
            m.chat,
            `*يا خائن!* 🙀😠 أنت مرتبط بالفعل بـ *${زوجك}*.\n\nإذا كنت تريد الانفصال أولاً اكتب: *${usedPrefix}terminar*`,
            m,
            { contextInfo: { mentionedJid: [m.sender, spac] } }
        )
    } 
    
    // التحقق إذا كان الطرف الآخر مرتبكاً
    if (pacar != '') {
        let زوج_الطرف_الآخر = await conn.getName(pacar)
        return await conn.reply(m.chat, `*❌ لا يمكنك خطبة ${await conn.getName(who)} لأنها مرتبطة بـ ${زوج_الطرف_الآخر}!*`, m)
    }

    // إرسال طلب الزواج
    global.db.data.users[m.sender].pasangan = who // تسجيل الطلب مؤقتاً
    let textPropose = `*_${ktnmbk.getRandom()}_*\n\n😳 *@${m.sender.split('@')[0]}* يتقدم لخطبتك علناً!!!\nيا *@${who.split('@')[0]}* هل تقبلين العرض؟\n\n❤️ *للقبول اكتب:* \n*${usedPrefix}aceptar @${m.sender.split('@')[0]}*\n\n💔 *للرفض اكتب:* \n*${usedPrefix}rechazar @${m.sender.split('@')[0]}*`

    await conn.reply(m.chat, textPropose, m, {
        contextInfo: {
            mentionedJid: [who, m.sender],
            externalAdReply: {
                title: '💍 طلب زواج جديد من GOKU BLACK BOT',
                body: 'لحظات الحب والارتباط',
                thumbnail: await (await fetch('https://telegra.ph/file/bb6768e019760933dadc7.jpg')).buffer(),
                sourceUrl: 'https://whatsapp.com/channel/0029VajVvLh65yD79998vA1S',
                mediaType: 1
            }
        }
    })
}

handler.command = /^(futurarelacion|pareja|زوجني|خطبة|خطوبه|couple)$/i
handler.group = true

export default handler

// --- رسائل الحب المعربة ---
let ktnmbk = [
    'هناك لحظات لا أحب فيها أن أكون وحيداً، أريدكِ أنتِ فقط لتكوني معي.',
    'لقد أدركت أخيراً أنكِ الكنز الذي كنت أبحث عنه، هل تقبلين أن تكوني شريكتي؟',
    'أشكر عيني لأنها قادتني إليكِ، أنتِ أجمل ما رأت.',
    'لا أعدكِ بأن أكون الأفضل، لكنني أعدكِ بأن أحبكِ بصدق وأجعلكِ سعيدة.',
    'أنا مجرد شخص عادي، لكن حبي لكِ ليس عادياً، هل تقبلين بي؟',
    'أريد أن أكون الشخص الذي يجعلكِ تبتسمين كل يوم، هل تقبلين قلبي؟',
    'لقد كنت أخفي مشاعري لفترة طويلة، واليوم قررت أن أقولها: أنا أحبكِ، هل تكونين لي؟',
    'أرى بقية حياتي في عينيكِ، هل نبدأ الرحلة معاً؟',
    'قد لا أملك كل شيء، لكنني أملك ما يكفي من الحب لكِ وحدكِ.',
    'أنتِ لستِ فقط هواء أتنفسه، أنتِ الدم الذي يجري في عروقي.',
    'لا أعلم متى سينتهي عمري، لكنني أعلم أن حبي لكِ سيبقى للأبد.',
    'هل يمكنكِ إعطائي عنوان قلبكِ؟ يبدو أنني تهت في جمال عينيكِ.',
    'الخريطة لا تنفعني، فقد ضعت في حبكِ، فهل تلملمين شتاتي؟',
    'أريد أن أجعل كل أحزانكِ ملكي، وكل سعادتي ملككِ، هل نبقى معاً؟'
]
