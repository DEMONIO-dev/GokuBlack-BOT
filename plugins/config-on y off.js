import fetch from 'node-fetch'
import fs from 'fs'

let handler = async (m, {conn, usedPrefix, command, args, isOwner, isAdmin, isROwner, text}) => {
    let chat = global.db.data.chats[m.chat]
    let user = global.db.data.users[m.sender]
    let bot = global.db.data.settings[conn.user.jid] || {}
    let toUser = `${m.sender.split('@')[0]}`
    let aa = toUser + '@s.whatsapp.net'
    
    let isEnable = /true|enable|(turn)?on|1/i.test(command)
    let type = (args[0] || '').toLowerCase()
    let isAll = false
    let isUser = false

    // منطق التحكم (Logic)
    switch (type) {
        case 'welcome': case 'bienvenida':
            if (!m.isGroup) { if (!isOwner) { global.dfail('group', m, conn); throw false }
            } else if (!isAdmin) { global.dfail('admin', m, conn); throw false }
            chat.welcome = isEnable
            break
        case 'detect': case 'detec':
            if (!m.isGroup) { if (!isOwner) { global.dfail('group', m, conn); throw false }
            } else if (!isAdmin) { global.dfail('admin', m, conn); throw false }
            chat.detect = isEnable
            break
        case 'antidelete': case 'delete':
            if (m.isGroup && !(isAdmin || isOwner)) { global.dfail('admin', m, conn); throw false }
            chat.delete = isEnable
            break
        case 'public':
            isAll = true
            if (!isROwner) { global.dfail('rowner', m, conn); throw false }
            global.opts['self'] = !isEnable
            break
        case 'antilink':
            if (m.isGroup && !(isAdmin || isOwner)) { global.dfail('admin', m, conn); throw false }
            chat.antiLink = isEnable
            break
        case 'modohorny': case 'modocaliente':
            if (m.isGroup && !(isAdmin || isOwner)) { global.dfail('admin', m, conn); throw false }
            chat.modohorny = isEnable
            break
        case 'autolevelup':
            if (m.isGroup && !(isAdmin || isOwner)) { global.dfail('admin', m, conn); throw false }
            chat.autolevelup = isEnable
            break
        case 'chatgpt': case 'ia':
            isAll = true
            if (!isOwner) { global.dfail('owner', m, conn); throw false }
            bot.modoia = isEnable
            break
        case 'anticall':
            isAll = true
            if (!isROwner) { global.dfail('rowner', m, conn); throw false }
            bot.antiCall = isEnable
            break
        // يمكنك إضافة بقية الحالات (switch) هنا بنفس النمط المختصر
        
        default:
            if (!/[01]/.test(command)) {
                let configMenu = `🥊 *GOKU BLACK BOT MD - SETTINGS* 🥊\n`
                configMenu += `🌟 مـرحـبـاً: @${toUser}\n`
                configMenu += `🚀 المطور: DEMONIO\n\n`
                configMenu += `⚙️ *قائمة التحكم (ON/OFF):*\n`
                configMenu += `┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈\n`
                configMenu += `✦ الترحيب: ${chat.welcome ? '✅' : '❌'}\n`
                configMenu += `✦ الكشف: ${chat.detect ? '✅' : '❌'}\n`
                configMenu += `✦ وضع البالغين: ${chat.modohorny ? '✅' : '❌'}\n`
                configMenu += `✦ منع الروابط: ${chat.antiLink ? '✅' : '❌'}\n`
                configMenu += `✦ الذكاء الاصطناعي: ${bot.modoia ? '✅' : '❌'}\n`
                configMenu += `✦ منع المكالمات: ${bot.antiCall ? '✅' : '❌'}\n`
                configMenu += `✦ الوضع الخاص: ${global.opts['self'] ? '❌' : '✅'}\n`
                configMenu += `┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈\n`
                configMenu += `💡 استخدم: *${usedPrefix + command} welcome* (مثال)\n`
                configMenu += `\n${wm}`

                return await conn.reply(m.chat, configMenu, fkontak, { mentions: [aa] })
            }
            throw false
    }

    // رسالة التأكيد النهائية
    await conn.reply(
        m.chat,
        `🥊 *GOKU BLACK SETTINGS*\n\n` +
        `✨ *الميزة:* ${type}\n` +
        `✅ *الحالة:* ${isEnable ? 'تـم الـتـفـعـيـل' : 'تـم الـتـعـطـيـل'}\n` +
        `🚀 *بواسطة: ادمن*`,
        fkontak,
        m
    )
}

handler.help = ['en', 'dis'].map((v) => v + 'able <option>')
handler.tags = ['group', 'owner']
handler.command = /^((en|dis)able|(tru|fals)e|(turn)?o(n|ff)|[01])$/i
export default handler
