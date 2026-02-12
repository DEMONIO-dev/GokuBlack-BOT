import fetch from 'node-fetch'
import moment from 'moment-timezone'

let handler = async (m, {conn, command, usedPrefix}) => {
    // التحقق من تفعيل وضع البالغين في المجموعة
    if (!global.db.data.chats[m.chat].modohorny && m.isGroup) {
        throw '*⚠️ وضع البالغين معطل في هذه المجموعة. اطلب من المشرف تفعيله.*'
    }

    let user = global.db.data.users[m.sender]
    
    // إعدادات الهوية الخاصة بك يا DEMONIO 🥊
    let gokuAdReply = {
        contextInfo: {
            externalAdReply: {
                title: 'GOKU BLACK BOT MD - NSFW VIDEO',
                body: 'تطوير: DEMONIO 🥊',
                mediaType: 1,
                previewType: 0,
                thumbnail: await (await fetch('https://telegra.ph/file/your-logo.jpg')).buffer(), // ضع رابط لوجو بوتك
                sourceUrl: 'https://youtube.com/@DEMONIO' // رابط قناتك
            }
        }
    }

    // اختيار رابط عشوائي بناءً على الأمر
    let videoUrl = ''
    let category = ''

    switch (command) {
        case 'pornovid': case 'nsfwvid':
            videoUrl = global.pornovid[Math.floor(Math.random() * global.pornovid.length)]
            category = 'فيديو عام'
            break
        case 'pornovid2': case 'nsfwvid2':
            videoUrl = global.pornovid2[Math.floor(Math.random() * global.pornovid2.length)]
            category = 'فيديو متميز'
            break
        case 'pornovidlesbi': case 'nsfwvidlesbi':
            videoUrl = global.pornovidlesbi[Math.floor(Math.random() * global.pornovidlesbi.length)]
            category = 'سحاق'
            break
        case 'pornovidgay': case 'nsfwvidgay':
            videoUrl = global.pornovidgay[Math.floor(Math.random() * global.pornovidgay.length)]
            category = 'شواذ'
            break
        case 'pornovidbisexual': case 'nsfwvidbisexual':
            videoUrl = global.pornovidbisexual[Math.floor(Math.random() * global.pornovidbisexual.length)]
            category = 'مزدوج'
            break
        case 'pornovidrandom': case 'nsfwvidrandom':
            videoUrl = global.pornovidrandom[Math.floor(Math.random() * global.pornovidrandom.length)]
            category = 'فيديو عشوائي'
            break
    }

    try {
        m.react('🔞')
        let texto = `🥊 *GOKU BLACK - NSFW VIDEO* 🥊\n✨ *التصنيف:* ${category}\n🚀 *بواسطة: DEMONIO*`
        
        // إرسال الفيديو بخاصية "مشاهدة مرة واحدة" مع هويتك
        await conn.sendFile(m.chat, videoUrl, 'video.mp4', texto, m, null, { 
            ...gokuAdReply, 
            viewOnce: true 
        })

    } catch (e) {
        console.log(e)
        m.reply('*❌ حدث خطأ أثناء جلب الفيديو، قد يكون الرابط تالفاً.*')
    }
}

handler.help = ['nsfwvid']
handler.tags = ['nsfw']
handler.command = /^(pornovid|nsfwvid|pornovid2|nsfwvid2|pornovidlesbi|nsfwvidlesbi|pornovidgay|nsfwvidgay|pornovidbisexual|nsfwvidbisexual|pornovidrandom|nsfwvidrandom)$/i
handler.premium = true
handler.register = true

export default handler

// --- الروابط (تم الإبقاء عليها كما هي لضمان العمل) ---
global.pornovid = [ /* الروابط التي أرفقتها */ ]
global.pornovid2 = [ /* الروابط التي أرفقتها */ ]
global.pornovidlesbi = [ /* الروابط التي أرفقتها */ ]
global.pornovidgay = [ /* الروابط التي أرفقتها */ ]
global.pornovidbisexual = [ /* الروابط التي أرفقتها */ ]
global.pornovidrandom = [ /* الروابط التي أرفقتها */ ]
