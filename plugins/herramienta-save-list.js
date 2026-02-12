import fs from 'fs'
import path from 'path'

const globalContentFile = path.join(process.cwd(), './database/globalContent.json')
const localContentFile = path.join(process.cwd(), './database/localContent.json')

// دالة تحميل المحتوى العالمي
function loadGlobalContent() {
    try {
        if (fs.existsSync(globalContentFile)) {
            const data = fs.readFileSync(globalContentFile, 'utf8')
            return JSON.parse(data)
        }
        return {}
    } catch (e) {
        return {}
    }
}

// دالة تحميل المحتوى المحلي
function loadLocalContent() {
    try {
        if (fs.existsSync(localContentFile)) {
            const data = fs.readFileSync(localContentFile, 'utf8')
            return JSON.parse(data)
        }
        return {}
    } catch (e) {
        return {}
    }
}

let handler = async (m, {conn, text, isOwner, usedPrefix, command}) => {
    const localContent = loadLocalContent()
    const chat = localContent[m.chat] || {savedContent: {}}
    const globalContent = loadGlobalContent()
    let response = ''

    const itemsPerPage = 30
    let page = 1
    if (text && !text.toLowerCase().startsWith('get ')) {
        const pageNum = parseInt(text.trim())
        if (!isNaN(pageNum) && pageNum > 0) page = pageNum
    }

    // --- ميزة استرجاع الملصقات (Get Sticker) ---
    if (text && text.toLowerCase().startsWith('get ')) {
        const commandText = text.slice(4).trim().toLowerCase()
        const commandEntry = Object.entries(global.db.data.sticker).find(([_, value]) => value.text === commandText)

        if (!commandEntry) throw `❌ *خطأ:* هذا الأمر غير موجود أو غير مرتبط بملصق.`
        const [hash, commandData] = commandEntry
        const {data, isAnimated, chat: commandChat} = commandData

        if (commandChat !== null && commandChat !== m.chat && !isOwner)
            throw `⚠️ *تنبيه:* هذا الأمر محلي لمجموعة أخرى، لا تملك صلاحية رؤيته.`
        
        if (!data) throw `❌ لم يتم العثور على بيانات الملصق.`
        
        const stickerBuffer = Buffer.from(data, 'base64')
        await conn.sendFile(m.chat, stickerBuffer, 'sticker.webp', '', m, isAnimated || false, {
            contextInfo: {
                externalAdReply: {
                    title: 'استرجاع ملصق | GOKU BLACK BOT',
                    body: `الأمر: ${commandText}`,
                    mediaType: 2,
                    thumbnail: fs.readFileSync('./src/grupos.jpg') // تأكد من المسار
                }
            }
        })
        await m.react('✅')
        return
    }

    const isGlobalCommand = /^(listasglobal|globalcmd|cmdlist)$/i.test(command)

    if (isGlobalCommand) {
        // --- عرض القائمة العالمية ---
        const globalSaved = Object.entries(globalContent)
        const globalCommands = isOwner ? Object.entries(global.db.data.sticker).filter(([_, value]) => value.chat === null) : []
        
        if (globalSaved.length === 0 && (!isOwner || globalCommands.length === 0)) {
            return m.reply(`*📍 لا يوجد محتوى عالمي مخزن حالياً.*`)
        }

        response += `🌐 *« القائمة العالمية »*\n`
        response += `═══════════════════════\n`
        
        const start = (page - 1) * itemsPerPage
        const paginatedGlobal = globalSaved.slice(start, start + itemsPerPage)

        paginatedGlobal.forEach(([keyword, data], index) => {
            response += `🔹 *${start + index + 1}.* ${keyword}\n`
            response += `   └─ *النوع:* ${data.type}\n\n`
        })

        if (isOwner && globalCommands.length > 0) {
            response += `🔧 *أوامر المطور (Global)*\n`
            const paginatedGlobalCommands = globalCommands.slice(start, start + itemsPerPage)
            paginatedGlobalCommands.forEach(([key, value], index) => {
                response += `🔸 *${value.text}* [${key}]\n`
            })
        }
        
    } else {
        // --- عرض القائمة المحلية للمجموعة ---
        const localSaved = Object.entries(chat.savedContent)
        const localCommands = Object.entries(global.db.data.sticker).filter(([_, value]) => value.chat === m.chat)

        if (localSaved.length === 0 && localCommands.length === 0) {
            return m.reply(`*📍 لا يوجد محتوى مخزن لهذه المجموعة.*`)
        }

        response += `📍 *« محتوى المجموعة »*\n`
        response += `═══════════════════════\n`
        
        const start = (page - 1) * itemsPerPage
        const paginatedLocal = localSaved.slice(start, start + itemsPerPage)

        paginatedLocal.forEach(([keyword, data], index) => {
            response += `🔹 *${start + index + 1}.* ${keyword}\n`
            response += `   └─ *النوع:* ${data.type}\n\n`
        })

        if (localCommands.length > 0) {
            response += `🛠️ *الأوامر المحلية*\n`
            const paginatedCommands = localCommands.slice(start, start + itemsPerPage)
            paginatedCommands.forEach(([key, value], index) => {
                response += `🔸 *${value.text}* [${key}]\n`
            })
        }
    }

    response += `═══════════════════════\n`
    response += `📖 الصفحة [ ${page} ]\n`
    response += `💡 استخدم \`${usedPrefix + command} 2\` للمزيد\n`
    response += `💡 للحصول على ملصق: \`${usedPrefix + command} get [الاسم]\`\n`
    
    await conn.reply(m.chat, response.trim(), m)
}

handler.help = ['listcmd', 'cmdlist']
handler.tags = ['tools']
handler.command = /^(listas|listcmd|cmdlist|listasglobal|globalcmd|cmdglobal|قوائم|الاوامر)$/i
handler.register = true

export default handler
