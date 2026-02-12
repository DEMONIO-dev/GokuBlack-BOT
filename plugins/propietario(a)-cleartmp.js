import { tmpdir } from 'os'
import path, { join } from 'path'
import { existsSync, readdirSync, statSync, unlinkSync } from 'fs'

let handler = async (m, { conn, __dirname }) => {
    // إرسال رسالة البدء
    await conn.reply(m.chat, `*🗑️ جاري تنظيف المجلدات المؤقتة في GOKU BLACK BOT MD...*`, m)

    // تحديد مسارات المجلدات المؤقتة
    const tmpFolders = [tmpdir(), join(__dirname, '../tmp')]
    const files = []

    // جمع كافة الملفات من المجلدات المحددة
    tmpFolders.forEach((dirname) => {
        if (existsSync(dirname)) {
            readdirSync(dirname).forEach((file) => files.push(join(dirname, file)))
        }
    })

    let deletedFilesCount = 0

    // البدء في عملية الحذف
    files.forEach((file) => {
        try {
            const stats = statSync(file)
            // الحذف فقط إذا كان ملفاً وليس مجلداً لتجنب الأخطاء
            if (stats.isFile()) {
                unlinkSync(file)
                deletedFilesCount++
            }
        } catch (e) {
            console.error(`❌ فشل حذف الملف: ${file}`)
        }
    })

    return conn.reply(m.chat, `*✅ تمت عملية التنظيف بنجاح!*\n\n*🧹 تم حذف:* ${deletedFilesCount} ملف مؤقت.`, m)
}

handler.help = ['cleartmp']
handler.tags = ['owner']
// تعريب الأوامر
handler.command = /^(تنظيف_المؤقت|مسح_المؤقت|cleartmp|cleartemp|borrartmp)$/i
handler.owner = true

export default handler
