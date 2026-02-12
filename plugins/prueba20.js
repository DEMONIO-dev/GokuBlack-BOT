import fs from 'fs'
import yaoiImages from 'module-gatadios'

let handler = async (m, { conn, usedPrefix, command }) => {
    // الحصول على بيانات عشوائية من المكتبة
    const resultJson = yaoiImages.getRandomImage()

    // تنسيق النص الذي سيظهر داخل الحدث
    let txt = `*📄 الاسم:* ${resultJson.name}\n\n`
    txt += `*✍️ المؤلف:* ${resultJson.author}\n\n`
    txt += `*📝 الوصف:* ${resultJson.description}`

    try {
        // إرسال الرسالة بنظام Event (الحدث) الجديد
        // ملاحظة: قد لا يظهر بشكل صحيح على جميع إصدارات واتساب القديمة
        await conn.sendEventV2(
            m.chat, 
            'GOKU BLACK EVENT ⚡', // عنوان الحدث الأساسي
            txt.trim(),            // تفاصيل الوصف
            'إضغط هنا للتفاصيل 🔍', // نص الزر أو التلميح
            false                  // خيار إضافي (غالباً للـ Location)
        )

    } catch (e) {
        console.error(e)
        // في حال فشل إرسال الحدث، نرسلها كرسالة عادية كخيار احتياطي
        m.reply(`*⚠️ حدث خطأ أثناء إرسال الفعالية، إليك البيانات نصياً:*\n\n${txt}`)
    }
}

handler.help = ['prueba36']
handler.tags = ['advanced']
handler.command = /^(prueba36|تجربة36|اختبار_حدث)$/i
handler.rowner = true // حصري لـ DEMONIO

export default handler
