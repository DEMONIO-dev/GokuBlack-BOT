import fetch from 'node-fetch'

let handler = async (m, {conn, usedPrefix, text, args, command}) => {
try {
let pp = gataImg 

// 1. إرسال الرسالة الصوتية أولاً
// يمكنك تغيير الرابط بالأسفل لأي صوت تريده (صوت غوكو مثلاً)
let audio = 'https://files.catbox.moe/t2eeno.mp4' 
await conn.sendMessage(m.chat, { audio: { url: audio }, fileName: 'error.mp3', mimetype: 'audio/mpeg', ptt: true }, { quoted: m })

const cat = `🌑 *معلومات المطور - GOKU BLACK BOT MD* 🌑
* الاسم: 𝐃𝐄𝐌𝐎𝐍𝐈𝐎 🌑🔥

*---------------------*

*قسم المساعدة (𝐃𝐄𝐌𝐎𝐍𝐈𝐎)*
*${asistencia}*

*---------------------*
✨ جاري إرسال بطاقة تعريف المالك الرسمي...`

// بيانات الـ VCard الخاصة بك
let officialContact = [
  ['213666885817', '𝐃𝐄𝐌𝐎𝐍𝐈𝐎 🌑🔥', 'المالك والمطور الأساسي', 'demoniodev@gmail.com', 'الجزائر 🇩🇿', 'https://github.com/DEMONIO', 'لا تلمس كبريائي.. فالنهاية ستكون وخيمة.']
]

let lista = []
for (let i = 0; i < officialContact.length; i++) {
    const contact = officialContact[i]
    const number = String(contact[0])
    let ofc = await conn.getName(number + '@s.whatsapp.net').catch(() => '𝐃𝐄𝐌𝐎𝐍𝐈𝐎')
    const biografia = await conn.fetchStatus(number + '@s.whatsapp.net').catch(() => null)
    let bio = biografia?.status?.toString() || contact[6]

    lista.push([
        number,
        ofc,
        contact[1], // الاسم المزخرف
        contact[2], // الوصف
        contact[3], // الإيميل
        contact[4], // الدولة
        contact[5], // الرابط
        bio         // البيو
    ])
}

const safeField = (field) => (field === undefined || field === null) ? '' : field.toString()
let safeLista = lista.map((contact) => contact.map(safeField))

// 2. إرسال صورة المالك مع تفاصيل الإعلان
await conn.sendFile(m.chat, pp, 'owner.jpg', cat, fkontak, false, {
    contextInfo: {
        externalAdReply: {
            title: '𝐆𝐎𝐊𝐔 𝐁𝐋𝐀𝐂𝐊 𝐁𝐎𝐓 𝐌𝐃',
            body: '✨ المطور الرسمي: 𝐃𝐄𝐌𝐎𝐍𝐈𝐎',
            previewType: 0,
            thumbnail: gataImg,
            sourceUrl: 'https://youtube.com/ch_demonio' 
        }
    }
})

// 3. إرسال بطاقة الاتصال (VCard)
await conn.sendContactArray(m.chat, safeLista, null, {quoted: m})

} catch (e) {
    console.log(e)
    await m.reply('*❌ عذراً:* حدث خطأ أثناء إرسال بيانات المالك.')
}
}

handler.help = ['owner']
handler.tags = ['info']
handler.command = /^(المالك|المطور|المبرمج|owner|creator)$/i

export default handler
