import fetch from 'node-fetch'
import gtts from 'node-gtts'
import { readFileSync, unlinkSync } from 'fs'
import { join } from 'path'

// إعداد اللغة العربية للنظام الصوتي
const idioma = 'ar' 
const sistema1 = 'أنت الآن GOKU BLACK BOT MD، بوت واتساب ذكي وقوي ومساعد. أجب دائماً بأسلوب فخم ومباشر.'

const handler = async (m, {conn, text, usedPrefix, command}) => {
    if (usedPrefix == 'a' || usedPrefix == 'A') return
    
    // التحقق من وجود نص
    if (!text) throw `*⚠️ يا DEMONIO، أدخل سؤالاً لأجيبك بصوتي..*\n\n*مثال:* ${usedPrefix + command} من أنت؟`

    try {
        // إظهار حالة "يسجل مقطعاً صوتياً"
        conn.sendPresenceUpdate('recording', m.chat)

        // دالة جلب الرد من الذكاء الاصطناعي (تعتمد على المفتاح العالمي في بوتك)
        async function getOpenAIChatCompletion(texto) {
            const openaiAPIKey = global.openai_key
            if (!global.chatgpt.data.users[m.sender]) global.chatgpt.data.users[m.sender] = []
            let chgptdb = global.chatgpt.data.users[m.sender]
            chgptdb.push({role: 'user', content: texto})

            const url = 'https://api.openai.com/v1/chat/completions'
            const headers = {'Content-Type': 'application/json', Authorization: `Bearer ${openaiAPIKey}`}
            const data = {model: 'gpt-3.5-turbo', messages: [{role: 'system', content: sistema1}, ...chgptdb]}
            
            const response = await fetch(url, {method: 'POST', headers: headers, body: JSON.stringify(data)})
            const result = await response.json()
            return result.choices[0].message.content
        }

        let respuesta = await getOpenAIChatCompletion(text)
        
        // تحويل النص المرجوع إلى صوت
        const audio = await tts(respuesta, idioma)
        
        // إرسال الريكورد
        await conn.sendMessage(m.chat, { audio: audio, fileName: 'goku.mp3', mimetype: 'audio/mpeg', ptt: true }, { quoted: m })

    } catch (e) {
        console.error(e)
        // في حال فشل OpenAI، محاولة استخدام API بديل سريع
        try {
            const fgapi = await fetch(`https://api-fgmods.ddns.net/api/info/openai?text=${encodeURIComponent(text)}&symsg=${encodeURIComponent(sistema1)}&apikey=XlwAnX8d`)
            const fgjson = await fgapi.json()
            const audio2 = await tts(fgjson.result, idioma)
            await conn.sendMessage(m.chat, { audio: audio2, fileName: 'goku.mp3', mimetype: 'audio/mpeg', ptt: true }, { quoted: m })
        } catch {
            m.reply('❌ عذراً، حدث خطأ في معالجة الصوت.')
        }
    }
}

handler.help = ['iavoz <نص>']
handler.tags = ['ai']
// إضافة أوامر عربية مثل "صوت" و "تحدث"
handler.command = /^(openaivoz|chatgptvoz|iavoz|صوت|تحدث|ذكاء_صوتي)$/i

export default handler

// دالة تحويل النص إلى صوت (TTS)
async function tts(text = 'error', lang = 'ar') {
    return new Promise((resolve, reject) => {
        try {
            const tts = gtts(lang)
            const filePath = join(global.__dirname(import.meta.url), '../tmp', 1 * new Date() + '.wav')
            tts.save(filePath, text, () => {
                const buffer = readFileSync(filePath)
                unlinkSync(filePath)
                resolve(buffer)
            })
        } catch (e) {
            reject(e)
        }
    })
}
