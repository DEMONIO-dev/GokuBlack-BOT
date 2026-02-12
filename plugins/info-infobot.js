import db from '../lib/database.js'
import ws from 'ws'
import os from 'os'
import moment from 'moment'
import speed from 'performance-now'
import { sizeFormatter } from 'human-readable'

let format = sizeFormatter({std: 'JEDEC', decimalPlaces: 2, keepTrailingZeroes: false, render: (literal, symbol) => `${literal} ${symbol}B`})

const used = process.memoryUsage()

async function getSystemInfo() {
    let cpuInfo = os.cpus()
    let modeloCPU = cpuInfo && cpuInfo.length > 0 ? cpuInfo[0].model : 'غير متوفر'
    const startTime = Date.now()
    const endTime = Date.now()
    
    return {
        latencia: `${endTime - startTime} ms`,
        plataforma: os.platform(),
        núcleosCPU: cpuInfo ? cpuInfo.length : 'غير متوفر',
        modeloCPU: modeloCPU,
        arquitecturaSistema: os.arch(),
        versiónSistema: os.release(),
        memory: humanFileSize(used.rss) // استخدام الذاكرة الفعلية
    }
}

let handler = async (m, {conn, usedPrefix}) => {
    let _uptime = process.uptime() * 1000
    let uptime = new Date(_uptime).toISOString().substr(11, 8)
    let totalreg = Object.keys(global.db.data.users).length
    let rtotalreg = Object.values(global.db.data.users).filter((user) => user.registered == true).length
    let totalStats = Object.values(global.db.data.stats).reduce((total, stat) => total + stat.total, 0)
    const chats = Object.entries(conn.chats).filter(([id, data]) => id && data.isChats)
    let totalchats = Object.keys(global.db.data.chats).length
    let totalf = Object.values(global.plugins).filter((v) => v.help && v.tags).length
    const groupsIn = chats.filter(([id]) => id.endsWith('@g.us'))
    
    let totaljadibot = [...new Set([...global.conns.filter((conn) => conn.user && conn.ws.socket && conn.ws.socket.readyState !== ws.CLOSED).map((conn) => conn)])]
    const totalUsers = totaljadibot.length
    
    let timestamp = speed()
    let latensi = speed() - timestamp
    const {restrict} = global.db.data.settings[conn.user.jid] || {}
    const {autoread} = global.opts

    getSystemInfo().then(async (data) => {
        let info = `╭━━━━[ *إحصائيات GOKU BLACK* ]━━━━━⬣
┃🌑 *المطور الأساسي:*
┃ღ 𝐃𝐄𝐌𝐎𝐍𝐈𝐎 🌑🔥
┃┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
┃🥊 *الإصدار الحالي:*
┃ღ ${vs}
┃┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
┃⚙️ *البادئة (Prefix):*
┃ღ [ *${usedPrefix}* ]
┃┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
┃📊 *إجمالي الأوامر:*
┃ღ ${totalf} أمر
┃┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
┃💬 *الدردشات الخاصة:*
┃ღ ${chats.length - groupsIn.length}
┃┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
┃🏘️ *دردشات المجموعات:*
┃ღ ${groupsIn.length}
┃┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
┃⏳ *وقت التشغيل:* ┃ღ ${uptime}
┃┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
┃⚡ *السرعة (Latency):*
┃ღ ${latensi.toFixed(4)} ms
┃┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
┃🤖 *البوتات الفرعية:* ┃ღ ${totalUsers} نشط
┃┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
┃📈 *الأوامر المنفذة:* ┃ღ ${toNum(totalStats)}
┃┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
┃👥 *المستخدمين المسجلين:* ┃ღ ${rtotalreg} من أصل ${totalreg}
┃┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
┃📖 *القراءة التلقائية:*
┃ღ ${autoread ? '*مفعل ✔*' : '*معطل ✘*'}
┃┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
┃🚫 *القيود (Restrict):* ┃ღ ${restrict ? '*مفعل ✔*' : '*معطل ✘*'} 
╰━━━━━━━━━━━━━━━━━━⬣`

        await conn.sendFile(m.chat, gataImg, 'info.jpg', info, fkontak, false, {
            contextInfo: {
                externalAdReply: {
                    title: '𝐆𝐎𝐊𝐔 𝐁𝐋𝐀𝐂𝐊 𝐁𝐎𝐓 𝐌𝐃',
                    body: '✨ معلومات النظام وإحصائيات الاستخدام',
                    previewType: 0,
                    thumbnail: gataImg,
                    sourceUrl: 'https://youtube.com/ch_demonio'
                }
            }
        })
    })
}

handler.help = ['infobot']
handler.tags = ['info']
// أوامر التشغيل: معلومات، معلومات_البوت، infobot
handler.command = /^(infobot|معلومات|معلومات_البوت|infogata|info)$/i

export default handler

function toNum(number) {
    if (number >= 1000 && number < 1000000) return (number / 1000).toFixed(1) + 'k'
    if (number >= 1000000) return (number / 1000000).toFixed(1) + 'M'
    return number.toString()
}

function humanFileSize(bytes) {
    const unidades = ['B', 'KB', 'MB', 'GB', 'TB', 'PB']
    const exponente = Math.floor(Math.log(bytes) / Math.log(1024))
    return `${(bytes / Math.pow(1024, exponente)).toFixed(2)} ${unidades[exponente]}`
}
