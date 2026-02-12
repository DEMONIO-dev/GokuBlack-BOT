let handler = async (m, {conn, text}) => {
    let id = m.chat
    conn.math = conn.math ? conn.math : {}

    // منع التلاعب إذا كان هناك نظام ألعاب حسابية مفعل
    if (id in conn.math) {
        clearTimeout(conn.math[id][3])
        delete conn.math[id]
        return m.reply('⚠️ *توقف عن الغش!* تم إلغاء العملية الحسابية الحالية.')
    }

    if (!text) return m.reply('*⚠️ تنبيه:* يرجى إدخال العملية الحسابية.\n\n*مثال:* .احسب 5 + 5 * 2')

    // تنظيف النص وتحويل الرموز الرياضية إلى لغة برمجية
    let val = text
        .replace(/[^0-9\-\/+*×÷πEe()piPI/]/g, '')
        .replace(/×/g, '*')
        .replace(/÷/g, '/')
        .replace(/π|pi/gi, 'Math.PI')
        .replace(/e/gi, 'Math.E')
        .replace(/\/+/g, '/')
        .replace(/\++/g, '+')
        .replace(/-+/g, '-')

    // تنسيق العملية للعرض الجمالي في الرد
    let format = val
        .replace(/Math\.PI/g, 'π')
        .replace(/Math\.E/g, 'e')
        .replace(/\//g, '÷')
        .replace(/\*/g, '×')

    try {
        // تنفيذ العملية الحسابية
        let result = new Function('return ' + val)()
        if (!result && result !== 0) throw result
        
        m.reply(`*🔢 النتيجة الحسابية:*\n\n📊 *العملية:* ${format}\n✅ *الناتج:* _${result}_`)
        
    } catch (e) {
        return m.reply(`❌ *خطأ:* يرجى إدخال أرقام ورموز رياضية صحيحة فقط مثل: (-, +, *, /, π, e)`)
    }
}

handler.help = ['calc <العملية>']
handler.tags = ['tools']
// إضافة "احسب" و "حساب" كأوامر عربية
handler.command = /^(calc(ulat(e|or))?|kalk(ulator)?|احسب|حساب)$/i
handler.exp = 5

export default handler
