import util from 'util'
import path from 'path'

let handler = async (m, { conn }) => {
    // التحقق مما إذا كانت ميزة الصوتيات مفعلة في المجموعة
    if (!db.data.chats[m.chat].audios && m.isGroup) return 

    // إضافة مكافأة بسيطة للمستخدم عند تفعيل الرد (اختياري)
    global.db.data.users[m.sender].money += 100
    global.db.data.users[m.sender].exp += 100

    // مسار ملف الصوت
    let vn = './media/a.mp3'

    // إرسال الملف الصوتي كـ "تسجيل صوتي" (PTT)
    await conn.sendFile(m.chat, vn, 'a.mp3', null, m, true, {
        type: 'audioMessage',
        ptt: true,
        contextInfo: {
            externalAdReply: {
                showAdAttribution: false,
                title: 'GOKU BLACK BOT MD',
                body: 'By: DEMONIO-dev',
                mediaType: 1,
                sourceUrl: 'https://github.com/DEMONIO-dev',
                thumbnailUrl: 'https://telegra.ph/file/aea15921a50814cf331ae.jpg'
            }
        }
    })
}

// الكلمات التي تستفز البوت ليرسل الصوت (يدعم الألف بالعربي والـ A بالإنجليزي)
handler.customPrefix = /^(أ|أأ|آ|ا|a|A|ª)$/i
handler.command = new RegExp()

export default handler
