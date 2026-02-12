let handler = async (m, { conn, usedPrefix, command }) => {
    let fkontak = {
        key: { participant: '0@s.whatsapp.net', remoteJid: 'status@broadcast', fromMe: false, id: 'GOKU_BLACK_BREAKUP' },
        message: {
            contactMessage: {
                vcard: `BEGIN:VCARD\nVERSION:3.0\nN:Sy;GOKU BLACK;;;\nFN:GOKU BLACK\nitem1.TEL;waid=${m.sender.split('@')[0]}:${m.sender.split('@')[0]}\nitem1.X-ABLabel:Ponsel\nEND:VCARD`
            }
        },
        participant: '0@s.whatsapp.net'
    }

    let who = m.sender
    let name = await conn.getName(who)
    let partnerJid = global.db.data.users[m.sender].pasangan
    let user = global.db.data.users[m.sender]

    try {
        // --- حالة: المستخدم ليس لديه شريك أصلاً ---
        if (!partnerJid || partnerJid == '') {
            return await conn.reply(
                m.chat,
                `*يا ${name}، أنت لست مرتبطاً بأحد لكي تنفصل عنه!* 💨\n\nأنت حر كالعصفور حالياً.`,
                fkontak,
                m
            )
        }

        let partnerName = await conn.getName(partnerJid)
        let partnerData = global.db.data.users[partnerJid]

        // --- حالة: الانفصال النهائي ---
        // نقوم بحذف العلاقة من الطرفين
        user.pasangan = ''
        if (partnerData) partnerData.pasangan = ''

        let breakupMsg = `💔 *لقد انتهى كل شيء...*\n\nأعلن *${name}* انفصاله رسمياً عن @${partnerJid.split('@')[0]} ( ${partnerName} ).\n\nنرجو أن يكون قراراً صحيحاً لكلاكما. الحياة تستمر! 🍃\n\n*${name} 💔 @${partnerJid.split('@')[0]}*`

        await conn.sendMessage(
            m.chat,
            {
                text: breakupMsg,
                contextInfo: {
                    mentionedJid: [m.sender, partnerJid],
                    externalAdReply: {
                        title: '💔 انفصال - GOKU BLACK BOT MD',
                        body: 'تم فسخ الارتباط بنجاح',
                        thumbnailUrl: 'https://telegra.ph/file/bb6768e019760933dadc7.jpg',
                        sourceUrl: 'https://whatsapp.com/channel/0029VajVvLh65yD79998vA1S',
                        mediaType: 1
                    }
                }
            },
            { quoted: m }
        )

    } catch (e) {
        console.log(e)
        await conn.reply(m.chat, `*❌ حدث خطأ أثناء محاولة الانفصال.*`, fkontak, m)
    }
}

handler.command = /^(cortar|romper|finish|terminar|انفصال|انفصل|طلاق)$/i
handler.group = true

export default handler
