let handler = async (m, {conn, text, usedPrefix, command}) => {
// --- إعدادات الهوية ---
let text_ = 'مرحباً بك في أنظمة GOKU BLACK BOT MD ⚡'
let img = 'https://qu.ax/Vmpl.jpg'
let titulo = 'GOKU BLACK BOT MD'
let canal = 'قناة DEMONIO الرسمية 👑'
let id = '120363160031023229@newsletter' // معرف القناة
let titulo_cita = 'تنبيه من المطور'
let text_cita = 'اضغط هنا لمتابعة التحديثات'
let img_cita = 'https://qu.ax/TPVV.jpg'
let titulo_fkontak = 'DEMONIO 👑'

// --- إنشاء اتصال وهمي (Fake Contact) لزيادة الهيبة ---
let fkontak = { 
    key: { 
        participant: `0@s.whatsapp.net`, 
        ...(m.chat ? { remoteJid: `6285600793871-1614953337@g.us` } : {}) 
    }, 
    message: { 
        'contactMessage': { 
            'displayName': `${titulo_fkontak}`, 
            'vcard': `BEGIN:VCARD\nVERSION:3.0\nN:XL;${titulo_fkontak},;;;\nFN:${titulo_fkontak},\nitem1.TEL;waid=${m.sender.split('@')[0]}:${m.sender.split('@')[0]}\nitem1.X-ABLabel:Ponsel\nEND:VCARD`, 
            'jpegThumbnail': null, 
            thumbnail: null, 
            sendEphemeral: true
        }
    }
}

// --- إرسال الرسالة مع ميزة الاقتباس من قناة (Forwarded Newsletter) ---
await conn.sendMessage(m.chat, { 
    text: text_ || 'GOKU BLACK BOT MD',
    contextInfo: { 
        forwardingScore: 999, 
        isForwarded: true, 
        forwardedNewsletterMessageInfo: { 
            newsletterName: canal, 
            newsletterJid: id 
        }, 
        externalAdReply: { 
            title: titulo_cita, 
            body: text_cita, 
            thumbnailUrl: img_cita, 
            sourceUrl: 'https://whatsapp.com/channel/0029Va9y69S89ini7YpS942S', // رابط قناتك
            mediaType: 1, 
            renderLargerThumbnail: true 
        }
    }
}, { quoted: fkontak })
}

handler.help = ['fake10']
handler.tags = ['owner']
handler.command = /^(fake10|تجربة_وهمية|رسالة_قناة)$/i
handler.owner = true

export default handler
