import fetch from 'node-fetch'
import axios from 'axios'
import { Configuration, OpenAIApi } from 'openai'

// مفتاح API مشفر للحماية
const apikey_base64 = 'c2stcHJvai1tUzN4bGZueXo0UjBPWV8zbm1DVDlMQmlmYXhYbVdaa0ptUVFJMDVKR2FxdHZCbk9ncWZjRXdCbEJmMU5WN0lYa0pncVJuM3BNc1QzQmxia0ZKMVJ5aEJzUl93NzRXbll5LWdjdkowT0NQUXliWTBOcENCcDZIOTlCVVVtcWxuTjVraEZxMk43TGlMU0RsU0s1cXA5Tm1kWVZXc0E='
const apikey = Buffer.from(apikey_base64, 'base64').toString('utf-8')

const handler = async (m, {conn, text, usedPrefix, command}) => {
    if (usedPrefix == 'a' || usedPrefix == 'A') return
    
    // التنبيه عند عدم إدخال نص
    if (!text) throw `*⚠️ يا DEMONIO، يجب أن تكتب سؤالاً أو طلباً لكي أجيبك.*\n\n*مثال:* ${usedPrefix + command} كيف أصنع كود بوت واتساب؟`

    // تعليمات النظام (System Prompt) - يمكنك تعديلها لتجعل البوت يتحدث كغوكو بلاك
    let systemPrompt = `Actuaras como GOKU BLACK BOT MD, un asistente inteligente, serio y poderoso.`

    // الأوامر الأساسية للذكاء الاصطناعي
    if (/^(ia|chatgpt|ai|ذكاء)$/i.test(command)) {
        try {
            conn.sendPresenceUpdate('composing', m.chat)

            // محاولة جلب الرد من OpenAI
            const response = await axios.post(
                'https://api.openai.com/v1/chat/completions',
                {
                    model: 'gpt-4o-mini',
                    messages: [
                        { role: 'system', content: systemPrompt },
                        { role: 'user', content: text }
                    ],
                    max_tokens: 1000
                },
                {
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${apikey}`
                    }
                }
            )

            const result = response.data.choices[0].message.content
            await m.reply(result)

        } catch (error) {
            console.error(error)
            // محاولة جلب الرد من مصدر بديل في حال فشل OpenAI
            try {
                let gpt = await fetch(`https://api.simsimi.net/v2/?text=${encodeURIComponent(text)}&lc=ar`)
                let res = await gpt.json()
                if (res.success) await m.reply(res.success)
            } catch {
                m.reply(`❌ *خطأ:* عذراً، خوادم الذكاء الاصطناعي مشغولة حالياً.`)
            }
        }
    }
}

handler.help = ['ia <سؤال>']
handler.tags = ['ai']
// إضافة "ذكاء" و "بوت" كأوامر عربية
handler.command = /^(openai|chatgpt|ia|ai|ذكاء|بوت|ai2)$/i

export default handler
