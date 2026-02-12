import fs from 'fs'
import path from 'path'

const globalContentFile = path.join(process.cwd(), './database/globalContent.json')
const localContentFile = path.join(process.cwd(), './database/localContent.json')

// وظائف التحميل والحفظ
function loadGlobalContent() {
    try { if (fs.existsSync(globalContentFile)) return JSON.parse(fs.readFileSync(globalContentFile, 'utf8')); return {}; } catch (e) { return {}; }
}
function saveGlobalContent(data) { fs.writeFileSync(globalContentFile, JSON.stringify(data, null, 2), 'utf8'); }
function loadLocalContent() {
    try { if (fs.existsSync(localContentFile)) return JSON.parse(fs.readFileSync(localContentFile, 'utf8')); return {}; } catch (e) { return {}; }
}
function saveLocalContent(data) { fs.writeFileSync(localContentFile, JSON.stringify(data, null, 2), 'utf8'); }

let handler = async (m, {conn, text, usedPrefix, command, isOwner}) => {
    const localContent = loadLocalContent()
    const chat = localContent[m.chat] || {savedContent: {}}
    
    // التحقق من وجود أي محتوى محفوظ أصلاً
    if (!chat.savedContent && (!global.db.data.sticker || Object.keys(global.db.data.sticker).length === 0) && !fs.existsSync(globalContentFile))
        return m.reply('*⚠️ لا يوجد محتوى أو أوامر محفوظة حالياً لحذفها.*')

    const isAdmin = m.isGroup ? (await conn.groupMetadata(m.chat)).participants.find(p => p.id === m.sender)?.admin : false

    if (text) {
        const keyword = text.toLowerCase().trim()

        // 1. محاولة الحذف من المحتوى المحلي للمجموعة
        if (chat.savedContent && chat.savedContent[keyword]) {
            const contentCreator = chat.savedContent[keyword].creator
            if (m.sender === contentCreator || isAdmin || isOwner) {
                delete chat.savedContent[keyword]
                saveLocalContent(localContent)
                await m.reply(`✅ تم حذف الرد التلقائي الخاص بـ *${keyword}* من هذه المجموعة بنجاح.`)
                await m.react('✅')
            } else {
                throw `*❌ خطأ:* لا يمكنك حذف هذا المحتوى إلا إذا كنت صاحبه أو مشرفاً أو مطور البوت.`
            }
            return
        }

        // 2. محاولة الحذف من المحتوى العالمي (للمطور فقط)
        if (isOwner) {
            const globalContent = loadGlobalContent()
            if (globalContent[keyword]) {
                delete globalContent[keyword]
                saveGlobalContent(globalContent)
                await m.reply(`✅ تم حذف المحتوى العالمي الخاص بـ *${keyword}* بنجاح.`)
                await m.react('✅')
                return
            }
        }

        // 3. محاولة الحذف من أوامر الملصقات/الصور (Sticker Commands)
        const commandEntry = Object.entries(global.db.data.sticker).find(([_, value]) => value.text === keyword)
        if (commandEntry) {
            const [hash, commandData] = commandEntry
            const {creator} = commandData

            if (isOwner || m.sender === creator || isAdmin) {
                delete global.db.data.sticker[hash]
                await m.reply(`✅ تم حذف الأمر المرتبط بـ *${keyword}* بنجاح.`)
                await m.react('✅')
            } else {
                throw `*❌ خطأ:* ليس لديك الصلاحية لحذف هذا الأمر.`
            }
            return
        }
        throw `*⚠️ تنبيه:* الكلمة أو الأمر *${keyword}* غير موجود في قاعدة البيانات.`

    } else if (m.quoted && m.quoted.fileSha256) {
        // الحذف عن طريق الرد على الملصق/الصورة المرتبطة بالأمر
        const hash = m.quoted.fileSha256.toString('base64')
        if (global.db.data.sticker[hash]) {
            const {creator} = global.db.data.sticker[hash]

            if (isOwner || m.sender === creator || isAdmin) {
                delete global.db.data.sticker[hash]
                await m.reply(`✅ تم حذف الأمر المرتبط بهذا المحتوى بنجاح.`)
                await m.react('✅')
            } else {
                throw `*❌ خطأ:* ليس لديك الصلاحية لحذف هذا الأمر.`
            }
        } else {
            throw `*⚠️ تنبيه:* هذا المحتوى غير مرتبط بأي أمر حالياً.`
        }
    } else {
        throw `*⚠️ طريقة الاستخدام:* استخدم الكلمة المفتاحية بعد الأمر أو قم بالرد على الملصق المرتبط.\nمثال: *${usedPrefix + command} كلمة*`
    }
}

handler.help = ['delcmd <كلمة>']
handler.tags = ['tools']
handler.command = /^(delsave|delcmd|حذف_رد|حذف_امر)$/i
handler.register = true

export default handler
