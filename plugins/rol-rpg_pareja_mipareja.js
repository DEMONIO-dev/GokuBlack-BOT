let handler = async (m, { conn, usedPrefix, command }) => {
    let fkontak = {
        key: { participant: '0@s.whatsapp.net', remoteJid: 'status@broadcast', fromMe: false, id: 'GOKU_BLACK_LOVE' },
        message: {
            contactMessage: {
                vcard: `BEGIN:VCARD\nVERSION:3.0\nN:Sy;GOKU BLACK;;;\nFN:GOKU BLACK\nitem1.TEL;waid=${m.sender.split('@')[0]}:${m.sender.split('@')[0]}\nitem1.X-ABLabel:Ponsel\nEND:VCARD`
            }
        },
        participant: '0@s.whatsapp.net'
    }

    let who = m.sender
    let usuario = conn.getName(who)
    let persona = global.db.data.users[m.sender].pasangan

    // --- حالة: لا يوجد شريك ---
    if (!persona || persona == '') {
        return await conn.reply(
            m.chat,
            `*يا ${usuario}، أنت وحيد حالياً!* 🥥\n\nأنت لست في علاقة مع أي شخص.\n\n> *نصيحة:* إذا كنت تريد البحث عن شريك، استخدم الأمر: \n> *${usedPrefix}زوجني* أو *${usedPrefix}خطبة @منشن*`,
            fkontak,
            m
        )
    }

    try {
        // --- حالة: العلاقة رسمية (الطرفين وافقا) ---
        if (global.db.data.users[persona] && global.db.data.users[persona].pasangan == m.sender) {
            let partnerName = await conn.getName(persona)
            return await conn.reply(
                m.chat,
                `*تهانينا يا ${usuario}!* 💗\n\nأنت حالياً في علاقة رسمية مع: \n*@${persona.split('@')[0]}* ( ${partnerName} ) 💖\n\nأتمنى لكما حياة سعيدة ومستمرة!`,
                fkontak,
                m,
                { contextInfo: { mentionedJid: [m.sender, persona] } }
            )
        }

        // --- حالة: تم إرسال طلب ولم يتم الرد عليه بعد ---
        let partnerRequest = await conn.getName(persona)
        await conn.reply(
            m.chat,
            `🤨 يبدو أن *${partnerRequest}* لم يقم بالرد على طلبك حتى الآن.\n\nنظراً لتأخر الرد، سيتم إلغاء الطلب المعلق لتتمكن من البحث عن شخص آخر!`,
            fkontak,
            m,
            { contextInfo: { mentionedJid: [persona, m.sender] } }
        )
        
        // إعادة تعيين الشريك لأنه لم يقبل بعد
        global.db.data.users[m.sender].pasangan = ''

    } catch (e) {
        console.log(e)
        await conn.reply(m.chat, `*❌ حدث خطأ أثناء الاستعلام عن شريكك.*`, fkontak, m)
    }
}

handler.command = /^(sinceridad|mipareja|miamor|minovio|minovia|mylove|شريكي|حبيبي|شريكتي|حبيبتي)$/i
handler.group = true

export default handler
