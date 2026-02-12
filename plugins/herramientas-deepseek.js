import axios from 'axios'

const handler = async (m, {conn, text, usedPrefix, command}) => {
    // التحقق من إدخال نص للسؤال
    if (!text) return conn.reply(m.chat, `*⚠️ يا ${name}، أدخل سؤالاً للتحدث مع DeepSeek AI.*\n\n*مثال:* ${usedPrefix + command} كيف أطور مهاراتي في البرمجة؟`, m)

    try {
        // إظهار رد فعل الانتظار
        await m.react('🧠')

        // جلب الرد من API الخاص بـ DeepSeek
        let {data} = await axios.get(`https://archive-ui.tanakadomp.biz.id/ai/deepseek?text=${encodeURIComponent(text)}`)
        
        // التحقق من وجود نتيجة وإرسالها
        let response = data?.result || '❌ لم يتم الحصول على رد صالح من DeepSeek AI.'
        await m.reply(response)
        
        await m.react('✅')

    } catch (e) {
        console.error(e)
        await m.react('❌')
        await m.reply('*❌ حدث خطأ أثناء معالجة طلبك، قد يكون الخادم مشغولاً حالياً.*')
    }
}

handler.help = ['deepseek <نص>']
handler.tags = ['ai']
// إضافة "ديب_سيك" و "ذكاء3" كأوامر عربية
handler.command = /^(deepseek|ia3|ديب_سيك|ذكاء3)$/i

export default handler
