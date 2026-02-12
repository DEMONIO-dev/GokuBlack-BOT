/* تم التعديل بواسطة DEMONIO لبوت GOKU BLACK BOT MD */
import { existsSync, promises as fs, readdirSync, rmSync, unlinkSync } from 'fs'
import path from 'path'

const handler = async (m, {conn, usedPrefix}) => {
    // التأكد من أن الأمر يعمل من الرقم الرئيسي فقط
    if (global.conn.user.jid !== conn.user.jid) {
        return conn.sendMessage(
            m.chat,
            {text: `*⚠️ عذراً، هذا الأمر يستخدم فقط في الرقم الرئيسي للبوت.*`},
            {quoted: m}
        )
    }

    const sessionPath = './GataBotSession/'
    
    try {
        if (!existsSync(sessionPath)) {
            return await conn.sendMessage(m.chat, {text: `*❌ المجلد (GataBotSession) غير موجود أو فارغ بالفعل.*`}, {quoted: m})
        }

        const files = await fs.readdir(sessionPath)
        let filesDeleted = 0
        
        for (const file of files) {
            // حذف كل الملفات ما عدا ملف الاعتماد الأساسي لكي لا يسجل البوت خروج
            if (file !== 'creds.json') {
                await fs.unlink(path.join(sessionPath, file))
                filesDeleted++
            }
        }

        if (filesDeleted === 0) {
            await conn.sendMessage(
                m.chat,
                {text: `*✨ لا توجد ملفات مؤقتة لحذفها في مجلد الجلسة.*`},
                {quoted: m}
            )
        } else {
            await conn.sendMessage(
                m.chat,
                {text: `*🗑️ بدأت عملية التنظيف...*\n\n*✅ تم حذف: ${filesDeleted} ملف مؤقت.*\n*📂 تم الإبقاء على ملف الجلسة الأساسي (creds.json).*`},
                {quoted: m}
            )
        }
    } catch (err) {
        console.error('Error clean session:', err)
        await conn.sendMessage(m.chat, {text: `*❌ حدث خطأ أثناء محاولة تنظيف ملفات الجلسة.*`}, {quoted: m})
    }

    // رسالة نهائية لإرشاد المستخدم
    await conn.sendMessage(
        m.chat,
        {
            text: `*✅ تمت المهمة بنجاح!*\n\n*إذا لاحظت أن GOKU BLACK BOT MD لا يستجيب لبعض الأوامر الآن، يرجى إرسال بعض الرسائل السريعة (سبام) لتنشيط الاتصال.*\n\n*مثال:*\n${usedPrefix}ping\n${usedPrefix}ping`
        },
        {quoted: m}
    )
}

handler.help = ['clearsession']
handler.tags = ['owner']
// تعريب الأوامر
handler.command = /^(تنظيف_الجلسة|حذف_المؤقت|clearallsession|clearsession)$/i
handler.owner = true

export default handler
