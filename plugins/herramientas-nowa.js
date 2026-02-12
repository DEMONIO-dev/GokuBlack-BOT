let handler = async (m, {conn, text, usedPrefix, command}) => {
    let regex = /x/g
    
    // التحقق من إدخال الرقم
    if (!text) throw `*⚠️ تنبيه:* يرجى إدخال الرقم مع وضع علامة \`x\` لمكان الرقم المفقود.\n\n*مثال:* \n*${usedPrefix + command} 9665xxxxxxxx*`
    
    // التحقق من وجود علامة x
    if (!text.match(regex)) throw `*⚠️ خطأ:* يجب أن يحتوي الرقم على حرف \`x\` للتخمين.\n*مثال:* ${usedPrefix + command} 9665555555x`

    m.reply('*⌛ جاري الفحص والتخمين، يرجى الانتظار...*')

    let random = text.match(regex).length,
        total = Math.pow(10, random),
        array = []

    // عملية التخمين والفحص
    for (let i = 0; i < total; i++) {
        let list = [...i.toString().padStart(random, '0')]
        let result = text.replace(regex, () => list.shift()) + '@s.whatsapp.net'
        
        if (await conn.onWhatsApp(result).then((v) => (v[0] || {}).exists)) {
            let info = await conn.fetchStatus(result).catch((_) => {})
            array.push({exists: true, jid: result, ...info})
        } else {
            array.push({exists: false, jid: result})
        }
    }

    // تنسيق الرسالة النهائية
    let txt = '*✅ أرقام مسجلة في واتساب:* \n\n' +
        array
        .filter((v) => v.exists)
        .map((v) => `• *الرقم:* wa.me/${v.jid.split('@')[0]}\n• *الوصف:* ${v.status || 'لا يوجد بايو'}\n• *التاريخ:* ${v.setAt ? formatDate(v.setAt) : 'غير معروف'}`)
        .join('\n\n') +
        '\n\n*❌ أرقام غير مسجلة:* \n' +
        array
        .filter((v) => !v.exists)
        .map((v) => v.jid.split('@')[0])
        .join(', ')

    m.reply(txt)
}

handler.help = ['nowa <رقم مع x>']
handler.tags = ['tools']
// إضافة "فحص_واتس" كأمر عربي
handler.command = /^(nowa|فحص_واتس|تخمين)$/i

export default handler

// دالة تنسيق التاريخ للغة العربية
function formatDate(n) {
    let d = new Date(n)
    return d.toLocaleDateString('ar-EG', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    })
}
