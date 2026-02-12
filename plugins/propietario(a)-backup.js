import fs from 'fs'
import archiver from 'archiver'

let handler = async (m, {conn, text, usedPrefix, command}) => {
    // مسارات المجلدات الخاصة ببوت GOKU BLACK
    const databaseFolder = './database'
    const jadibtsFolder = './GataJadiBot' 
    const tarPath = './backup.tar.gz'
    let option = parseInt(text)

    if (![1, 2, 3].includes(option))
        return await m.reply(
            `*⚠️ خيارات النسخ الاحتياطي لـ GOKU BLACK BOT MD:*\n\n` +
            `*استخدم الأمر كالتالي:* \n` +
            `*${usedPrefix + command} 1* ⮕ إرسال ملف الجلسة (creds.json)\n` +
            `*${usedPrefix + command} 2* ⮕ إرسال قاعدة البيانات (database)\n` +
            `*${usedPrefix + command} 3* ⮕ إرسال مجلد JadiBot كاملاً`
        )

    try {
        let d = new Date()
        let date = d.toLocaleDateString('ar-EG', {day: 'numeric', month: 'long', year: 'numeric'})

        if (option === 1) {
            // تحديد مسار الجلسة سواء كان للبوت الرئيسي أو لـ JadiBot
            const path = conn.user.jid !== global.conn.user.jid 
                ? `./GataJadiBot/${conn.user.jid.split`@`[0]}/creds.json` 
                : './GataBotSession/creds.json'

            if (!fs.existsSync(path)) return await m.reply('⚠️ ملف الجلسة *creds.json* غير موجود حالياً.')

            let creds = fs.readFileSync(path)
            await m.reply(`📁 *جاري إرسال ملف الجلسة الخاص بك...*`)
            await conn.sendMessage(m.sender, {document: creds, mimetype: 'application/json', fileName: 'creds.json'}, {quoted: m})

        } else if (option === 2 || option === 3) {
            const targetFolder = option === 2 ? databaseFolder : jadibtsFolder
            const fileName = option === 2 ? 'database.tar.gz' : 'GataJadiBot.tar.gz'

            if (!fs.existsSync(targetFolder)) return await m.reply(`⚠️ المجلد *${targetFolder}* غير موجود.`)

            await m.reply(`_*🗂️ جاري ضغط الملفات وإرسال النسخة الاحتياطية...*_`)
            
            const output = fs.createWriteStream(tarPath)
            const archive = archiver('tar', {gzip: true, gzipOptions: {level: 9}})

            output.on('close', async () => {
                await conn.sendMessage(m.sender, {
                    document: fs.readFileSync(tarPath), 
                    mimetype: 'application/gzip', 
                    fileName: fileName,
                    caption: `✅ تم إنشاء النسخة الاحتياطية بنجاح\n📅 التاريخ: ${date}`
                }, {quoted: m})
                fs.unlinkSync(tarPath) // حذف الملف المؤقت بعد الإرسال
            })

            archive.on('error', (err) => { throw err })
            archive.pipe(output)
            archive.directory(targetFolder, false)
            archive.finalize()
        }
    } catch (e) {
        console.error(e)
        await m.reply(`*❌ حدث خطأ غير متوقع أثناء محاولة أخذ النسخة الاحتياطية.*`)
    }
}

handler.help = ['backup']
handler.tags = ['owner']
handler.command = /^(backup|respaldo|copia|نسخة)$/i
handler.owner = true // لضمان أمان بياناتك، أنت فقط (DEMONIO) من يستخدمه

export default handler
