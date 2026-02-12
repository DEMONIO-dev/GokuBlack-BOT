import cp from 'child_process'
import { promisify } from 'util'
const exec = promisify(cp.exec).bind(cp)

const handler = async (m) => {
    // إرسال رسالة انتظار فخمة
    await m.reply('🌑 *جاري قياس قوة الأكوان... استعد!*')
    
    try {
        // تنفيذ أمر اختبار السرعة
        let o = await exec('python3 speed.py --secure --share')
        const { stdout, stderr } = o

        if (stdout.trim()) {
            // استخراج رابط الصورة من المخرجات
            const match = stdout.match(/http[^"]+\.png/)
            const urlImagen = match ? match[0] : null
            
            let caption = `🌑 *نتائج سرعة GOKU BLACK:* \n\n${stdout.trim()}\n\n> *قوة السيرفر تحت السيطرة!* 🥊`
            
            if (urlImagen) {
                await conn.sendMessage(m.chat, { image: { url: urlImagen }, caption: caption }, { quoted: m })
            } else {
                await m.reply(caption)
            }
        }

        if (stderr.trim()) {
            const match2 = stderr.match(/http[^"]+\.png/)
            const urlImagen2 = match2 ? match2[0] : null
            await conn.sendMessage(m.chat, { image: { url: urlImagen2 }, caption: stderr.trim() }, { quoted: m })
        }

    } catch (e) {
        // في حال عدم توفر مكتبة speedtest في السيرفر
        let errorMsg = e.message
        if (errorMsg.includes('python3: can\'t open file \'speed.py\'')) {
            return m.reply('❌ *عذراً المطور DEMONIO:* ملف `speed.py` غير موجود في السيرفر حالياً.')
        }
        return m.reply(`❌ *خطأ:* \n${errorMsg}`)
    }
}

handler.help = ['speedtest']
handler.tags = ['info']
// أوامر التشغيل بالعربية: سرعة، فحص، اختبار_السرعة
handler.command = /^(speedtest?|test?speed|سرعة|فحص|اختبار_السرعة)$/i
handler.register = true

export default handler
