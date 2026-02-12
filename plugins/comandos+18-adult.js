import axios from 'axios'
import fetch from 'node-fetch'
import moment from 'moment-timezone'
import { sticker } from '../lib/sticker.js'
import { getRandomImageNsfw as nsfw } from 'module-gatadios'

let handler = async (m, {usedPrefix, command, conn}) => {
    // التحقق من تفعيل الوضع في المجموعة
    if (!global.db.data.chats[m.chat].modohorny && m.isGroup) {
        return m.reply('*⚠️ وضع البالغين معطل في هذه المجموعة. يجب على المشرف تفعيله أولاً.*')
    }

    let user = global.db.data.users[m.sender]
    
    // إعداد "المعاينة" الخاصة بك يا DEMONIO
    let customAdReply = {
        contextInfo: {
            externalAdReply: {
                title: 'GOKU BLACK BOT MD - NSFW MODE',
                body: 'تطوير: DEMONIO 🥊',
                mediaType: 1,
                previewType: 0,
                thumbnail: await (await fetch('https://telegra.ph/file/your-image-link.jpg')).buffer(), // ضع هنا رابط لوجو البوت الخاص بك
                sourceUrl: 'https://youtube.com/@DEMONIO' // رابط قناتك
            }
        }
    }

    try {
        m.react('🔞')
        let contenido = `🥊 *GOKU BLACK - NSFW* 🥊\n✨ *المستخدم:* ${user.premiumTime > 0 ? 'مميز ✅' : 'عادي ❌'}\n🚀 *بواسطة: DEMONIO*`
        
        let res;
        
        // منطق الأوامر
        if (/loli|سنجاب/.test(command)) res = nsfw('nsfwloli')
        if (/foot|قدم/.test(command)) res = nsfw('nsfwfoot')
        if (/ass|طيز/.test(command)) res = nsfw('nsfwass')
        if (/bdsm/.test(command)) res = nsfw('nsfwbdsm')
        if (/cum|قذف/.test(command)) res = nsfw('nsfwcum')
        if (/ero/.test(command)) res = nsfw('nsfwero')
        if (/femdom|سيطرة/.test(command)) res = nsfw('nsfwfemdom')
        if (/glass/.test(command)) res = nsfw('nsfwglass')
        if (/girl|بنت/.test(command)) res = nsfw('nsfwgirl')
        if (/hentai|هنتاي/.test(command)) res = nsfw('nsfwhentai')
        if (/orgy|أورجيا/.test(command)) res = nsfw('nsfworgy')
        
        // إرسال الصورة بنظام "مشاهدة مرة واحدة" مع هويتك الخاصة
        if (res) {
            await conn.sendFile(m.chat, res, 'error.jpg', contenido, m, null, { ...customAdReply, viewOnce: true })
        }

    } catch (e) {
        console.log(e)
        m.reply('*❌ حدث خطأ، تأكد من اتصال الـ API.*')
    }
}

handler.help = ['nsfw'].map(v => v + ' [command]')
handler.tags = ['nsfw']
// دعم الأوامر بالعربي والإنجليزي
handler.command = /^(pornololi|nsfwloli|pornopies|nsfwfoot|قدم|pornoass|nsfwass|طيز|pornobdsm|nsfwbdsm|pornocum|nsfwcum|pornoero|nsfwero|pornodominar|nsfwfemdom|pornoglass|nsfwglass|pornochica|nsfwgirl|بنت|pornohentai|nsfwhentai|هنتاي|pornorgia|nsfworgy)$/i

export default handler
