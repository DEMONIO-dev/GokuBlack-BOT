import uploadFile from '../lib/uploadFile.js'
import fs from 'fs'
import path from 'path'

// مسارات ملفات قاعدة البيانات
const globalContentFile = path.join(process.cwd(), './database/globalContent.json')
const localContentFile = path.join(process.cwd(), './database/localContent.json')

// وظائف تحميل وحفظ البيانات
function loadGlobalContent() {
    try { if (fs.existsSync(globalContentFile)) return JSON.parse(fs.readFileSync(globalContentFile, 'utf8')); return {}; } 
    catch (e) { return {}; }
}
function saveGlobalContent(data) { fs.writeFileSync(globalContentFile, JSON.stringify(data, null, 2), 'utf8'); }

function loadLocalContent() {
    try { if (fs.existsSync(localContentFile)) return JSON.parse(fs.readFileSync(localContentFile, 'utf8')); return {}; } 
    catch (e) { return {}; }
}
function saveLocalContent(data) { fs.writeFileSync(localContentFile, JSON.stringify(data, null, 2), 'utf8'); }

let handler = async (m, {conn, text, usedPrefix, command, isOwner}) => {
    global.db.data = global.db.data || {}
    global.db.data.sticker = global.db.data.sticker || {}
    
    const localContent = loadLocalContent()
    if (!localContent[m.chat]) localContent[m.chat] = {savedContent: {}}
    const chat = localContent[m.chat]

    if (!text) throw `*⚠️ طريقة الاستخدام الصحيحة:*
    
*ღ ${usedPrefix + command}* <الكلمة> (قم بالرد على المحتوى)
*ღ ${usedPrefix + command} <النص> - <الكلمة>*
*ღ ${usedPrefix + command} <الأمر>* (رد على ملصق/صورة لربطها بأمر مثل .help)`

    let content = {}, keywords, requiredKeywords, caption
    const q = m.quoted
    const splitText = text.split(/[-|]/).map((s) => s.trim())
    const hasSeparator = /[-|]/.test(text)

    if (q) {
        const isMedia = ['image', 'video', 'sticker', 'audio', 'application'].some((type) => q.mimetype?.startsWith(type))
        caption = hasSeparator ? splitText[0] : q.caption || q.fileName || ''

        if (hasSeparator) {
            requiredKeywords = splitText[1].split(',').map((k) => k.trim().toLowerCase())
        } else {
            keywords = text.split(',').map((k) => k.trim().toLowerCase())
        }

        if (isMedia) {
            const buffer = await q.download()
            if (q.mimetype.startsWith('video') && buffer.length > 30 * 1024 * 1024) throw '⚠️ *الفيديو يتجاوز حجم 30 ميجابايت. لا يمكن حفظه.*'

            content = {
                type: q.mtype === 'stickerMessage' ? 'sticker' : q.mimetype.startsWith('image') ? 'image' : q.mimetype.startsWith('video') ? 'video' : q.mimetype.startsWith('audio') ? 'audio' : 'document',
                data: buffer.toString('base64'),
                caption: caption,
                mimetype: q.mimetype,
                creator: m.sender,
                fileName: q.fileName || 'file'
            }

            // ربط ملصق أو صورة بأمر برمجي (للأوامر مثل .menu)
            if ((content.type === 'sticker' || content.type === 'image') && q.fileSha256 && !hasSeparator) {
                const hash = q.fileSha256.toString('base64')
                global.db.data.sticker[hash] = { text: text, creator: m.sender, at: +new Date() }
                await m.reply(`✅ تم ربط الأمر *${text}* بهذا المحتوى ${isOwner ? 'عالمياً' : 'في هذه المجموعة'} بنجاح.`)
                await m.react('✅'); return;
            }

            if (!hasSeparator) {
                content.keywords = keywords
                if (isOwner) {
                    const globalContent = loadGlobalContent(); globalContent[keywords[0]] = content; saveGlobalContent(globalContent)
                    await m.reply(`✅ تم إضافة *${keywords.join(', ')}* كـ رد تلقائي عالمي بنجاح.`)
                } else {
                    chat.savedContent[keywords[0]] = content; saveLocalContent(localContent)
                    await m.reply(`✅ تم حفظ *${keywords.join(', ')}* كـ رد تلقائي لهذه المجموعة فقط.`)
                }
                await m.react('✅'); return;
            } else { content.requiredKeywords = requiredKeywords }
        }
    } else {
        // حفظ نص فقط
        if (!hasSeparator) throw `*⚠️ تنبيه:* يرجى استخدام الفاصل (-) لحفظ الردود النصية.\nمثال: ${usedPrefix + command} الرد - الكلمة`
        content = { type: 'text', value: splitText[0], requiredKeywords: splitText[1].split(',').map((k) => k.trim().toLowerCase()), creator: m.sender }
    }

    const key = content.keywords ? keywords[0] : requiredKeywords[0]
    if (isOwner) {
        const globalContent = loadGlobalContent(); globalContent[key] = content; saveGlobalContent(globalContent)
        await m.reply(`✅ تم الحفظ بنجاح كـ رد عالمي (Global).\n📌 الكلمة: *${key}*`)
    } else {
        chat.savedContent[key] = content; saveLocalContent(localContent)
        await m.reply(`✅ تم الحفظ بنجاح لهذه المجموعة (Local).\n📌 الكلمة: *${key}*`)
    }
    await m.react('✅')
}

handler.help = ['save', 'guardar']
handler.tags = ['tools']
handler.command = /^(guardar|save|setcmd|addcmd|حفظ|اضف_رد)$/i
handler.register = true

export default handler

