import fetch from 'node-fetch'

let handler = async (m, {conn}) => {
    // إعدادات هوية غوكو بلاك في الرسالة
    let fkontak = {
        key: { participants: '0@s.whatsapp.net', remoteJid: 'status@broadcast', fromMe: false, id: 'GokuBlack' },
        message: {
            contactMessage: {
                vcard: `BEGIN:VCARD\nVERSION:3.0\nN:Sy;GokuBlack;;;\nFN:Goku Black\nitem1.TEL;waid=${m.sender.split('@')[0]}:${m.sender.split('@')[0]}\nitem1.X-ABLabel:Ponsel\nEND:VCARD`
            }
        },
        participant: '0@s.whatsapp.net'
    }

    await conn.fetchBlocklist()
        .then(async (data) => {
            let txt = `📛 *قائمة المحظورين لدى 𝐆𝐎𝐊𝐔 𝐁𝐋𝐀𝐂𝐊* 🌑\n\n`
            txt += `*الإجمالي :* ${data.length} مستخدم\n\n`
            txt += `╭━━━[ *القائمة السوداء* ]━━━⬣\n`
            
            for (let i of data) {
                txt += `┃🚫 @${i.split('@')[0]}\n`
            }
            
            txt += `╰━━━━━━━⬣\n\n`
            txt += `⚠️ *يرجى عدم الاتصال بالبوت لتجنب الحظر التلقائي.*\n\n`
            txt += `*Please do not call to avoid being Blocked, Thank you.*`

            return conn.reply(m.chat, txt, fkontak, m, {
                mentions: await conn.parseMention(txt)
            })
        })
        .catch((err) => {
            console.log(err)
            return conn.reply(m.chat, `🌑 *لا يوجد أي شخص محظور حالياً.*\n> السجل نظيف تماماً يا زعيم. 🥊`, m)
        })
}

handler.help = ['blocklist']
handler.tags = ['owner', 'main']
// أوامر التشغيل بالعربية: المحظورين، قائمة_الحظر، blocklist
handler.command = /^(bloqueados|bloqueadoslista|listablock|blocklist|listblock|listabloqueados|المحظورين|قائمة_الحظر)$/i

export default handler
