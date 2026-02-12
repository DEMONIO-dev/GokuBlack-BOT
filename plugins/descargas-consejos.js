import translate from '@vitalets/google-translate-api'
import axios from 'axios'

let handler = async (m, { conn, usedPrefix, command }) => {
    let name = await conn.getName(m.sender)
    
    try {
        if (command == 'consejo' || command == 'advice' || command == 'نصيحة') {
            let list = global.motivation
            let contenido = list[Math.floor(Math.random() * list.length)]
            
            // الترجمة للعربية تلقائياً
            let result = await translate(`${contenido}`, { to: 'ar', autoCorrect: true })
            
            let texto = `
✨ *أهلاً يا ${name}.. إليك هذه النصيحة:*

━━━━━━━━━━━━━━
🌿 *"${result.text}"*
━━━━━━━━━━━━━━`

            await m.reply(texto.trim())
            m.react('☘️')
        }

        if (command == 'frase2' || command == 'phrase2' || command == 'مقولة') {
            // جلب مقولة من الرابط المذكور
            let res = await axios.get('https://raw.githubusercontent.com/GataNina-Li/GataBot-MD/master/src/JSON/frase2.json')
            let list = res.data
            let contenido = list[Math.floor(list.length * Math.random())]
            let frase = contenido.motivasi
            
            let frase2 = await translate(`${frase}`, { to: 'ar', autoCorrect: true })
            
            let texto = `
🌟 *مقولة اليوم لك يا ${name}:*

━━━━━━━━━━━━━━
📜 *"${frase2.text}"*
━━━━━━━━━━━━━━`

            await m.reply(texto.trim())
            m.react('📜')
        }
    } catch (e) {
        console.log(e)
        m.reply(`❌ عذراً يا ${name}، حدث خطأ أثناء جلب النصيحة.`)
    }
}

handler.help = ['advice', 'phrase2']
handler.tags = ['tools']
handler.command = ['consejo', 'advice', 'نصيحة', 'frase2', 'phrase2', 'مقولة']
handler.register = true

export default handler

// قائمة التحفيز (تلقائياً ستترجم عند الطلب)
global.motivation = [
'Jangan bicara, bertindak saja. Jangan katakan, tunjukkan saja. Jangan janji, buktikan saja.',
'Jangan pernah berhenti melakukan yang terbaik hanya karena seseorang tidak memberi Anda penghargaan.',
'Bekerja saat mereka tidur. Belajar saat mereka berpesta. Hemat sementara mereka menghabiskan. Hiduplah seperti mimpi mereka.',
'Kunci sukses adalah memusatkan pikiran sadar kita pada hal-hal yang kita inginkan, bukan hal-hal yang kita takuti.',
'Jangan takut gagal. Ketakutan berada di tempat yang sama tahun depan seperti Anda saat ini.',
'Jika kita terus melakukan apa yang kita lakukan, we will keep getting what we get.',
'Jika Anda tidak dapat mengatasi stres, Anda tidak akan mengelola kesuksesan.',
'Kerja keras mengalahkan bakat ketika bakat tidak bekerja keras.'
]
