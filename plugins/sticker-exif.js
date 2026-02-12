// مطور بواسطة: DEMONIO-dev لـ GOKU BLACK BOT MD
let handler = async (m, { conn, args, usedPrefix, command }) => {
    // التحقق من المدخلات
    if (!args[0]) {
        return m.reply(
            `*⚠️ يرجى استخدام الأمر بالطريقة التالية:*\n\n*مثال:* ${usedPrefix}${command} اسم الحزمة | اسم الحقوق\n\n*تطبيق عملي:* ${usedPrefix}${command} GOKU BLACK | DEMONIO`
        )
    }

    // تقسيم النص المدخل بناءً على الفاصلة "|"
    let text = args.join(' ').split('|')
    let packname = text[0]?.trim()
    let author = text[1] ? text[1].trim() : ''

    // التحقق من وجود اسم الحزمة على الأقل
    if (!packname) return m.reply('*⚠️ يجب عليك إدخال اسم للحزمة (Packname) على الأقل.*')

    // حفظ البيانات في قاعدة بيانات المستخدم
    global.db.data.users[m.sender].packname = packname
    global.db.data.users[m.sender].author = author

    // رسالة التأكيد
    m.reply(
        `✅ *تم تحديث حقوق ملصقاتك بنجاح!*\n\nكل ملصق تصنعه الآن سيحمل لمستك الخاصة:\n📦 *اسم الحزمة:* ${packname}\n✍️ *المؤلف:* ${author || 'بدون اسم'}`
    )
}

handler.help = ['exif <اسم الحزمة> | <المؤلف>']
handler.tags = ['sticker']
handler.command = ['exif', 'حقوق', 'تغيير_الحقوق']
handler.register = true

export default handler
