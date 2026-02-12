// فحص بيانات البين بواسطة GOKU BLACK BOT MD
import request from 'request'

let handler = async (m, {command, args, text, usedPrefix}) => {
    // التحقق من إدخال الأرقام الستة الأولى (البين)
    if (!text) throw `*⚠️ تنبيه:* يرجى إدخال أرقام البين الستة الأولى.\n\n*مثال:* \n*${usedPrefix + command}* 457173`

    // تنظيف النص للحصول على أول 6 أرقام فقط
    let bin = text.replace(/\D/g, '').slice(0, 6)
    if (bin.length < 6) throw '*❌ خطأ:* البين يجب أن يتكون من 6 أرقام على الأقل.'

    request(`https://bins.antipublic.cc/bins/${bin}`, (error, response, body) => {
        try {
            if (body.includes('Invalid BIN') || body.includes('not found.') || body.includes('Error code 521') || body.includes('cloudflare')) {
                m.reply('*❌ خطأ:* هذا البين غير صالح أو لم يتم العثور عليه في قاعدة البيانات.')
            } else {
                const js = JSON.parse(body)
                const brand = js['brand'] || 'غير معروف'
                const country_name = js['country_name'] || 'غير معروف'
                const country_flag = js['country_flag'] || '🏳️'
                const country_currencies = js['country_currencies'] ? js['country_currencies'][0] : ''
                const bank = js['bank'] || 'غير معروف'
                const level = js['level'] || 'غير معروف'
                const type = js['type'] || 'غير معروف'

                const info = `
*💳 بـيـانـات الـبـيـن (BIN)*

*📍 البين:* ${bin}
*📊 النوع:* ${type} - ${brand} - ${level} 
*🏦 البنك:* ${bank} 
*🌍 الدولة:* ${country_name} ${country_flag} (${country_currencies})

> *GOKU BLACK BOT MD*`.trim()
                
                m.reply(info)
            }
        } catch (e) {
            console.error(e)
            m.reply('*❌ عذراً:* حدث خطأ أثناء جلب البيانات.')
        }
    })
}

handler.help = ['bininfo <bin>']
handler.tags = ['tools']
// إضافة "بين" و "فحص_بين" كأوامر عربية
handler.command = /^(bininfo|infobin|بين|فحص_بين)$/i

export default handler
