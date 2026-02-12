let handler = async (m, { isPrems, conn, usedPrefix }) => {
    let user = global.db.data.users[m.sender]
    let cooldown = 86400000 // 24 ساعة
    let time = user.lastcofre + cooldown
    
    // فحص ما إذا كان المستخدم قد استلم الصندوق بالفعل
    if (new Date() - user.lastcofre < cooldown) {
        throw `🎁 *لقد استلمت صندوقك اليومي بالفعل!*\nعد مجدداً بعد: *${msToTime(time - new Date())}* للاستلام مرة أخرى.`
    }

    let img = 'https://img.freepik.com/vector-gratis/cofre-monedas-oro-piedras-preciosas-cristales-trofeo_107791-7769.jpg?w=2000'
    
    // توليد جوائز عشوائية
    let dia = Math.floor(Math.random() * 30)
    let tok = Math.floor(Math.random() * 10)
    let money = Math.floor(Math.random() * 4000)
    let expp = Math.floor(Math.random() * 5000)

    // إضافة الجوائز لقاعدة البيانات
    user.limit += dia
    user.money += money
    user.joincount += tok
    user.exp += expp

    let texto = `
╭━━🎉━🎁━🎉━━⬣
┃✨ *تهانينا! لقد حصلت على صندوق الكنز!*
┃ ┈┈┈┈┈┈┈┈┈┈┈┈┈
┃💎 *الألماس:* +${dia}
┃🪙 *التوكن:* +${tok}
┃💰 *العملات:* +${money}
┃⚡ *الخبرة:* +${expp}
╰━━〔 *GOKU BLACK BOT* 〕━━⬣`.trim()

    const fkontak = {
        key: { participant: '0@s.whatsapp.net', remoteJid: 'status@broadcast', fromMe: false, id: 'GOKU_BLACK_COFFER' },
        message: {
            contactMessage: {
                vcard: `BEGIN:VCARD\nVERSION:3.0\nN:Sy;GOKU BLACK;;;\nFN:GOKU BLACK\nitem1.TEL;waid=${m.sender.split('@')[0]}:${m.sender.split('@')[0]}\nitem1.X-ABLabel:Ponsel\nEND:VCARD`
            }
        },
        participant: '0@s.whatsapp.net'
    }

    // إرسال النتيجة مع الواجهة الاحترافية
    await conn.sendMessage(m.chat, {
        image: { url: img },
        caption: texto,
        contextInfo: {
            mentionedJid: [m.sender],
            externalAdReply: {
                title: '🎁 الصندوق اليومي - غوكو بلاك',
                body: `تمت إضافة الجوائز لحسابك يا ${conn.getName(m.sender)}`,
                thumbnailUrl: img,
                sourceUrl: 'https://whatsapp.com/channel/0029VajVvLh65yD79998vA1S',
                mediaType: 1,
                renderLargerThumbnail: false
            }
        }
    }, { quoted: fkontak })

    user.lastcofre = new Date() * 1
}

handler.help = ['daily']
handler.tags = ['xp']
handler.command = ['coffer', 'cofre', 'abrircofre', 'صندوق', 'فتح_صندوق']
handler.level = 5 // يتطلب لفل 5 وما فوق

export default handler

function msToTime(duration) {
    let seconds = Math.floor((duration / 1000) % 60),
        minutes = Math.floor((duration / (1000 * 60)) % 60),
        hours = Math.floor((duration / (1000 * 60 * 60)) % 24)

    return `${hours} ساعة و ${minutes} دقيقة`
}
