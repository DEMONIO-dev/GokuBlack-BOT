import { execSync } from 'child_process'

const handler = async (m, { conn, text, usedPrefix, command }) => {
    // التفاعل لبدء عملية الفحص
    m.react('🔄')

    try {
        // محاولة سحب التحديثات من GitHub
        const stdout = execSync('git pull' + (m.fromMe && text ? ' ' + text : ''))
        let messager = stdout.toString()

        // إذا كان البوت محدثاً بالفعل
        if (messager.includes('Already up to date.')) {
            messager = `*✅ GOKU BLACK BOT MD محدث بالفعل إلى آخر إصدار.*`
        } 
        // إذا تم العثور على تحديثات وتنزيلها
        else if (messager.includes('Updating')) {
            messager = `*🚀 تم بنجاح جلب تحديثات جديدة!*\n\n*تفاصيل التحديث:*\n\`\`\`${messager}\`\`\``
        }

        conn.reply(m.chat, messager, m)

    } catch (e) {
        try {
            // في حال حدوث خطأ، فحص حالة الملفات المحلية (Conflicts)
            const status = execSync('git status --porcelain')
            if (status.length > 0) {
                const conflictedFiles = status
                    .toString()
                    .split('\n')
                    .filter((line) => line.trim() !== '')
                    .map((line) => {
                        // استثناء ملفات الجلسة والمؤقتة
                        if (
                            line.includes('.npm/') ||
                            line.includes('.cache/') ||
                            line.includes('tmp/') ||
                            line.includes('GataBotSession/') ||
                            line.includes('npm-debug.log')
                        ) {
                            return null
                        }
                        return '*→ ' + line.slice(3) + '*'
                    })
                    .filter(Boolean)

                if (conflictedFiles.length > 0) {
                    const errorMessage = `*⚠️ فشل التحديث التلقائي!*\n\nتوجد ملفات معدلة محلياً في سيرفرك تتعارض مع تحديثات المستودع. يرجى حذف التعديلات أو رفعها يدوياً لتتمكن من التحديث.\n\n*📂 الملفات المتعارضة:*\n${conflictedFiles.join('\n')}`
                    await conn.reply(m.chat, errorMessage, m)
                }
            }
        } catch (error) {
            console.error(error)
            await m.reply(`*❌ حدث خطأ غير متوقع أثناء محاولة التحديث.*`)
        }
    }
}

handler.help = ['update']
handler.tags = ['owner']
// تعريب الأوامر
handler.command = /^(update|actualizar|تحديث|تطوير)$/i
handler.rowner = true // حصري لـ DEMONIO فقط

export default handler
