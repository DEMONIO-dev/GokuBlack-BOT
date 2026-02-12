import fs from 'fs'
import fuzzysort from 'fuzzysort'

let handler = async (m, { usedPrefix, command, text }) => {
    // جلب قائمة بأسماء جميع الإضافات (Plugins) المتوفرة
    let ar = Object.keys(plugins)
    let ar1 = ar.map((v) => v.replace('.js', ''))

    if (!text) throw `*⚠️ يرجى إدخال اسم الملف (البلجن) المراد استخراجه.*\n\n*مثال:*\n${usedPrefix + command} menu`

    // البحث الذكي باستخدام fuzzysort للتعرف على الأسماء حتى لو كتبت بشكل تقريبي
    let results = fuzzysort.go(text, ar1)

    if (results.length === 0) {
        // في حال عدم العثور على الملف، يتم عرض اقتراحات للملفات الموجودة
        return m.reply(`*❌ لم يتم العثور على ملف باسم '${text}'.*\n\n*💡 جرب أحد الأسماء التالية:*\n${ar1.slice(0, 10).map((v) => ' ├ ' + v).join('\n')}`)
    }

    // اختيار أقرب نتيجة مطابقة
    let match = results[0].target
    
    try {
        // قراءة الملف وإرساله في رسالة مشفرة (Code Block)
        let pluginCode = fs.readFileSync('./plugins/' + match + '.js', 'utf-8')
        m.reply(`*📂 ملف الجلسة:* \`${match}.js\`\n\n\`\`\`javascript\n${pluginCode}\n\`\`\``)
    } catch (e) {
        console.error(e)
        m.reply(`*❌ فشل قراءة الملف. تأكد من وجوده في المسار الصحيح.*`)
    }
}

handler.help = ['getplugin']
handler.tags = ['owner']
// تعريب الأوامر
handler.command = /^(getplugin|gp|استخراج_ملف|جلب_كود)$/i
handler.rowner = true // حصري لك يا DEMONIO

export default handler
