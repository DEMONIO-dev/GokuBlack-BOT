import fetch from 'node-fetch'
import { JSDOM } from 'jsdom'

let handler = async (m, {conn, text, usedPrefix, command}) => {
    // تحديد النص المراد زخرفته (سواء المكتوب أو المقتبس)
    let input = text ? text : (m.quoted && m.quoted.text ? m.quoted.text : null)

    if (!input) throw `*⚠️ تنبيه:* يرجى إدخال النص الذي تريد زخرفته.\n\n*مثال:* \n*${usedPrefix + command}* GOKU BLACK`

    try {
        // إرسال رد فعل البدء
        await m.react('🪄')

        let styles = await stylizeText(input)
        let response = `*✨ زخارف النص الخاص بك:*\n\n` + 
            Object.entries(styles)
            .map(([name, value]) => `*【 ${name} 】*\n${value}`)
            .join('\n\n')

        // إرسال الرد المنسق
        conn.reply(m.chat, response.trim(), m)
        await m.react('✅')

    } catch (e) {
        console.error(e)
        m.reply('*❌ خطأ:* حدثت مشكلة أثناء جلب الزخارف.')
    }
}

handler.help = ['style <نص>']
handler.tags = ['tools']
// إضافة "زخرفة" و "زخرف" كأوامر عربية
handler.command = /^(style(text)?|زخرفة|زخرف)$/i
handler.exp = 0

export default handler

// دالة جلب الزخارف من المحرك الخارجي
async function stylizeText(text) {
    let res = await fetch('http://qaz.wtf/u/convert.cgi?text=' + encodeURIComponent(text))
    let html = await res.text()
    let dom = new JSDOM(html)
    let table = dom.window.document.querySelector('table').children[0].children
    let obj = {}
    
    for (let tr of table) {
        let name = tr.querySelector('.aname').innerHTML
        let content = tr.children[1].textContent.replace(/^\n/, '').replace(/\n$/, '')
        // تعريب أسماء الزخارف بشكل بسيط إذا لزم الأمر أو تركها كمعرفات
        obj[name + (obj[name] ? ' (إضافي)' : '')] = content
    }
    return obj
}
