import JavaScriptObfuscator from 'javascript-obfuscator'

let handler = async (m, {conn, text, usedPrefix, command}) => {
    // التحقق من إدخال الكود البرمجي
    if (!text) return m.reply(`*⚠️ تنبيه:* يرجى إدخال الكود الذي تريد تشفيره (Obfuscate).\n\n*مثال:* \n*${usedPrefix + command}* console.log("Hello World");`)

    try {
        // إظهار رد فعل المعالجة
        await m.react('🔐')

        // دالة التشفير مع إعدادات حماية عالية
        function obfuscateCode(code) {
            return JavaScriptObfuscator.obfuscate(code, {
                compact: true, // ضغط الكود
                controlFlowFlattening: true, // تعقيد تدفق البيانات
                deadCodeInjection: true, // حقن أكواد وهمية
                simplify: true, // تبسيط شكلي مع تعقيد داخلي
                numbersToExpressions: true, // تحويل الأرقام إلى معادلات معقدة
                stringArray: true, // تشفير النصوص
                splitStrings: true, // تقسيم النصوص المشفرة
                rotateStringArray: true
            }).getObfuscatedCode()
        }

        let obfuscatedCode = await obfuscateCode(text)

        // إرسال الكود المشفر
        await conn.sendMessage(m.chat, { text: obfuscatedCode }, { quoted: m })
        await m.react('✅')

    } catch (e) {
        console.error(e)
        await m.react('❌')
        await m.reply('*❌ خطأ:* حدثت مشكلة أثناء محاولة تشفير الكود، تأكد من أن الكود البرمجي صحيح.')
    }
}

handler.help = ['ofuscar <كود>']
handler.tags = ['tools']
// إضافة "تشفير_كود" و "تعمية" كأوامر عربية
handler.command = /^(ofuscar|ofuscador|تشفير_كود|تعمية)$/i

export default handler
