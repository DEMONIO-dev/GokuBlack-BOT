import fetch from 'node-fetch'

let { areJidsSameUser } = (await import(global.baileys)).default

let handler = async (m, { conn, text, participants, groupMetadata }) => {
    let fkontak = {
        key: { participant: '0@s.whatsapp.net', remoteJid: 'status@broadcast', fromMe: false, id: 'GOKU_BLACK_REJECT' },
        message: {
            contactMessage: {
                vcard: `BEGIN:VCARD\nVERSION:3.0\nN:Sy;GOKU BLACK;;;\nFN:GOKU BLACK\nitem1.TEL;waid=${m.sender.split('@')[0]}:${m.sender.split('@')[0]}\nitem1.X-ABLabel:Ponsel\nEND:VCARD`
            }
        },
        participant: '0@s.whatsapp.net'
    }

    let who = m.mentionedJid && m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : null
    
    if (!who) return await conn.reply(m.chat, `*⚠️ منشن الشخص الذي تريد رفض طلبه!*`, fkontak, m)

    try {
        let yo = conn.getName(m.sender)
        let tu = conn.getName(who)
        let userJid = who

        // التحقق من وجود الشخص في المجموعة
        let users = m.isGroup ? participants.find((v) => areJidsSameUser(v.jid, userJid)) : {}
        if (!users) return await conn.reply(m.chat, `*❌ هذا الشخص ليس موجوداً في المجموعة!*`, fkontak, m)

        // التحقق من أن الشخص لا يرفض نفسه
        if (userJid === m.sender) return await conn.reply(m.chat, `*❌ هل أنت مريض نفسياً؟ لا يمكنك رفض نفسك!*`, fkontak, m)

        // التحقق مما إذا كان هناك طلب أصلاً
        if (global.db.data.users[userJid].pasangan != m.sender) {
            return await conn.reply(
                m.chat,
                `*⚠️ يا ${yo}، لا يمكنك رفض @${userJid.split('@')[0]} لأنه لم يطلب يدك أصلاً!*`,
                fkontak,
                m,
                { contextInfo: { mentionedJid: [userJid] } }
            )
        } else {
            // تنفيذ الرفض ومسح الطلب المعلق
            global.db.data.users[userJid].pasangan = ''
            
            let rejectMsg = `💔 *للأسف يا @${userJid.split('@')[0]}...*\n\nلقد قرر(ت) *${yo}* رفض طلب الارتباط بك. 🚫\nلا تحزن، فالحياة مستمرة وقد تجد من يقدر قلبك في مكان آخر. 🍃\n\n*${yo} 💔 @${userJid.split('@')[0]}*`

            return await conn.sendMessage(
                m.chat,
                {
                    image: { url: 'https://telegra.ph/file/bb6768e019760933dadc7.jpg' }, // يمكنك وضع صورة حزينة هنا
                    caption: rejectMsg,
                    contextInfo: {
                        mentionedJid: [userJid, m.sender],
                        externalAdReply: {
                            title: '💔 تم الرفض - GOKU BLACK BOT',
                            body: 'نهاية قصة حب قبل أن تبدأ',
                            thumbnail: await (await fetch('https://telegra.ph/file/bb6768e019760933dadc7.jpg')).buffer(),
                            sourceUrl: 'https://whatsapp.com/channel/0029VajVvLh65yD79998vA1S',
                            mediaType: 1
                        }
                    }
                },
                { quoted: m }
            )
        }
    } catch (e) {
        console.log(e)
        await conn.reply(m.chat, `*❌ حدث خطأ أثناء معالجة الطلب.*`, fkontak, m)
    }
}

handler.command = /^(rechazar|cancelar|decline|رفض|إلغاء)$/i
handler.group = true

export default handler
