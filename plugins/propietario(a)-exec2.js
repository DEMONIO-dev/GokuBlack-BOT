import cp, { exec as _exec } from 'child_process'
import { promisify } from 'util'

let exec = promisify(_exec).bind(cp)

let handler = async (m, { conn, isOwner, isROwner, command, text }) => {
    // الأمان: هذا الأمر متاح فقط لـ DEMONIO (المطور الأساسي)
    if (!isROwner) return 
    
    // التفاعل برمز تعبيري لبدء التنفيذ
    m.react('💻')

    if (!text) return m.reply('*⚠️ يرجى إدخال أمر النظام (Linux/Bash) لتنفيذه.*')

    let o
    try {
        // تنفيذ الأمر المكتوب بعد علامة $
        o = await exec(text.trim())
    } catch (e) {
        o = e
    } finally {
        let { stdout, stderr } = o
        
        // إرسال المخرجات العادية (Success)
        if (stdout && stdout.trim()) {
            m.reply(`*✅ مخرجات النظام:*\n\n\`\`\`${stdout.trim()}\`\`\``)
        }
        
        // إرسال مخرجات الأخطاء (Errors)
        if (stderr && stderr.trim()) {
            m.reply(`*❌ خطأ في النظام:*\n\n\`\`\`${stderr.trim()}\`\`\``)
        }
    }
}

handler.help = ['$']
handler.tags = ['owner']
// البريفكس المخصص هو علامة $ متبوعة بمسافة
handler.customPrefix = /^[$] /
handler.command = new RegExp()
handler.rowner = true // حصري للمطور الرئيسي

export default handler
