import axios from 'axios'

let handler = async (m, {conn, usedPrefix, command, text}) => {
    let name = await conn.getName(m.sender)
    
    // التحقق من وجود نص للبحث
    if (!text) throw `🥊 *يا ${name}، يرجى كتابة ما تريد البحث عنه في تيك توك!*\n\n*مثال:*\n${usedPrefix + command} أهداف كريستيانو رونالدو`
    
    await m.react('⏳')

    try {
        // جلب نتائج البحث من API
        let { data: response } = await axios.get(`${apis}/search/tiktoksearch?query=${encodeURIComponent(text)}`)
        
        if (!response || !response.meta || !Array.isArray(response.meta) || response.meta.length === 0) {
            await m.react('❌')
            return m.reply(`❌ *عذراً يا ${name}، لم أجد أي نتائج لـ "${text}" على تيك توك.*`)
        }

        let searchResults = response.meta
        shuffleArray(searchResults) // خلط النتائج لضمان التنوع في كل مرة
        
        // اختيار أفضل 5 نتائج فقط لتجنب إغراق المحادثة
        let selectedResults = searchResults.slice(0, 5)

        await m.reply(`🔍 *بحثت لك عن:* ${text}\n🚀 *جاري إرسال أفضل المقاطع التي وجدتها...*`)

        // إرسال الفيديوهات
        for (let result of selectedResults) {
            await conn.sendMessage(m.chat, { 
                video: { url: result.hd }, 
                caption: `🎬 *العنوان:* ${result.title || 'بدون عنوان'}\n🥊 *بواسطة GOKU BLACK*` 
            }, { quoted: m })
            
            // تأخير بسيط بين كل فيديو لضمان وصولها بالترتيب
            await delay(2000)
        }

        await m.react('✅')

    } catch (error) {
        console.error(error)
        await m.react('❌')
        m.reply(`❌ *حدث خطأ أثناء البحث يا ${name}. حاول مجدداً لاحقاً.*`)
    }
}

handler.help = ['tiktoksearch']
handler.tags = ['downloader', 'search']
handler.command = /^(tiktoksearch|ttsearch|بحث_تيك)$/i
handler.register = true
handler.limit = 3

export default handler

// وظيفة لخلط المصفوفة
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// وظيفة التأخير
const delay = (time) => new Promise((res) => setTimeout(res, time))
