import yts from 'yt-search'

let handler = async (m, {conn, usedPrefix, text, args, command}) => {
    // التحقق من النص المراد البحث عنه
    if (!text) return conn.reply(m.chat, `🥊 *يا ${name}، أدخل اسم الفيديو أو القناة التي تريد البحث عنها في YouTube!*`, m)

    try {
        let result = await yts(text)
        let ytres = result.videos
        
        // إشعار المستخدم بالبدء
        m.react('🔍')

        let listSections = []
        // سنعرض أول 10 نتائج فقط لضمان سرعة الاستجابة وعدم تعليق الواتساب
        for (let i = 0; i < Math.min(ytres.length, 10); i++) {
            let v = ytres[i]
            listSections.push({
                title: `🎬 النتيجة رقم ${i + 1}`,
                rows: [
                    {
                        header: '🎵 صــوت (MP3)',
                        title: v.title,
                        description: `⏱️ المدة: ${v.timestamp} | 👁️ المشاهدات: ${v.views}`,
                        id: `${usedPrefix}ytmp3 ${v.url}`
                    },
                    {
                        header: '🎥 فـيـديـو (MP4)',
                        title: v.title,
                        description: `⏱️ المدة: ${v.timestamp} | 📅 الرفع: ${v.ago}`,
                        id: `${usedPrefix}ytmp4 ${v.url}`
                    },
                    {
                        header: '📄 مـلـف صـوتـي (DOC)',
                        title: v.title,
                        description: `إرسال كملف صوتي لتجنب حقوق النشر`,
                        id: `${usedPrefix}ytmp3doc ${v.url}`
                    }
                ]
            })
        }

        // إرسال القائمة المنسقة
        const listMessage = {
            text: `🥊 *نتائج بحث YouTube لـ:* ${text}`,
            footer: `\n🚀 *بواسطة: GOKU BLACK BOT MD*\n🌟 *المطور: DEMONIO*`,
            title: "🔍 قـائـمـة الـبـحـث 🔍",
            buttonText: "اخـتـر الـفـيـديـو مـن هـنـا",
            sections: listSections
        }

        await conn.sendMessage(m.chat, listMessage, { quoted: m })

    } catch (e) {
        console.log(e)
        m.reply(`❌ *حدث خطأ أثناء البحث يا حب. حاول مجدداً لاحقاً.*`)
    }
}

handler.help = ['playlist']
handler.tags = ['dl', 'search']
handler.command = /^playlist|ytbuscar|yts(earch)?|يوتيوب|بحث$/i 
handler.limit = 1
handler.level = 3 // جعلته متاحاً من ليفل 1 لزيادة التفاعل

export default handler
