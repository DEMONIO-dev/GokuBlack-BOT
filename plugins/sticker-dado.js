// مطور بواسطة: DEMONIO-dev لـ GOKU BLACK BOT MD
let handler = async (m, { conn, usedPrefix, command }) => {
    // روابط صور النرد (ملصقات)
    let dados = [
        'https://tinyurl.com/gdd01',
        'https://tinyurl.com/gdd02',
        'https://tinyurl.com/gdd003',
        'https://tinyurl.com/gdd004',
        'https://tinyurl.com/gdd05',
        'https://tinyurl.com/gdd006'
    ]
    
    // اختيار نرد عشوائي
    let url = dados[Math.floor(Math.random() * dados.length)]

    // إعداد رسالة اتصال وهمية (تستخدم كحقوق للبوت)
    let fkontak = {
        key: { participants: '0@s.whatsapp.net', remoteJid: 'status@broadcast', fromMe: false, id: 'GOKU BLACK' },
        message: {
            contactMessage: {
                vcard: `BEGIN:VCARD\nVERSION:3.0\nN:Sy;Bot;;;\nFN:GOKU BLACK BOT MD\nitem1.TEL;waid=${m.sender.split('@')[0]}:${m.sender.split('@')[0]}\nitem1.X-ABLabel:Ponsel\nEND:VCARD`
            }
        },
        participant: '0@s.whatsapp.net'
    }

    // إرسال رسالة انتظار بالعربية
    await conn.reply(
        m.chat,
        `*🎲 جاري رمي النرد من أجلك... حظاً موفقاً!*`,
        fkontak,
        m
    )

    // إرسال الملصق
    await conn.sendFile(m.chat, url, 'dice.webp', null, m, { 
        asSticker: true,
        contextInfo: {
            externalAdReply: {
                showAdAttribution: false,
                title: 'GOKU BLACK BOT MD',
                body: 'بواسطة: DEMONIO-dev',
                mediaType: 1,
                sourceUrl: 'https://github.com/DEMONIO-dev',
                thumbnailUrl: 'https://telegra.ph/file/aea15921a50814cf331ae.jpg'
            }
        }
    })
}

// الأوامر بالعربية والإنجليزية
handler.help = ['نرد']
handler.tags = ['game']
handler.command = ['dado', 'dados', 'dadu', 'نرد', 'زار']

export default handler
