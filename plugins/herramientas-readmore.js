let handler = async (m, {conn, text, usedPrefix, command}) => {
    // التحقق من وجود نص
    if (!text) throw `*⚠️ تنبيه:* يرجى إدخال النص الذي تريد تقسيمه.\n\n*مثال:* \n*${usedPrefix + command}* نص يظهر أولاً | نص يظهر بعد قراءة المزيد`

    let [l, r] = text.split`|`
    if (!l) l = ''
    if (!r) r = ''

    // دالة تلقائية لإضافة الزر إذا كان النص طويلاً جداً
    function insertReadMoreEverySixWords(str) {
        let words = str.split(' ')
        let result = []
        for (let i = 0; i < words.length; i += 6) {
            result.push(words.slice(i, i + 6).join(' '))
        }
        return result.join(` ${readMore} `)
    }

    if (l.split(' ').length > 6) {
        l = insertReadMoreEverySixWords(l)
    }
    if (r.split(' ').length > 6) {
        r = insertReadMoreEverySixWords(r)
    }

    // إرسال الرسالة المقسمة
    conn.reply(m.chat, l + readMore + r, m)
}

handler.help = ['readmore <نص1>|<نص2>']
handler.tags = ['tools']
// إضافة "اقرأ_المزيد" و "المزيد" كأوامر عربية
handler.command = ['leermas', 'readmore', 'اقرأ_المزيد', 'المزيد']
handler.register = true
handler.limit = 1

export default handler

// الرمز البرمجي الخاص بإخفاء النص في واتساب
const more = String.fromCharCode(8206)
const readMore = more.repeat(4001)
