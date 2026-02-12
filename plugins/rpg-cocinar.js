let handler = async (m, { command, usedPrefix, DevMode, args, conn }) => {
    let type = (args[0] || '').toLowerCase()
    let user = global.db.data.users[m.sender]
    let name = conn.getName(m.sender)

    const listaComida = [
        '◈ دجاج مشوي 🍖',
        '◈ دجاج مقلي 🍗',
        '◈ معكرونة بالدجاج 🍜',
        '◈ ستيك لحم بقر 🥩',
        '◈ بايلا بحرية 🥘',
        '◈ كاري الدجاج 🍲',
        '◈ لحم مشوي 🥠',
        '◈ سمك مشوي 🐟'
    ]

    // إعداد واجهة المطبخ
    let cocinar = `*🧑‍🍳 مطبخ غوكو بلاك - GOKU BLACK KITCHEN*\n`
    cocinar += `━━━━━━━━━━━━━━━━━━━━\n`
    cocinar += `🎟️ *بريميوم:* ${user.premium ? '✅' : '❌'}\n\n`

    // دالة فحص الإمكانيات
    const canCook = (reqs) => {
        let missing = []
        for (let res in reqs) {
            if (user[res] < reqs[res]) missing.push(`${global.rpg.emoticon(res) || res}`)
        }
        return missing.length === 0 ? '✅ *جاهز للطبخ*' : `❌ *ناقص:* ${missing.join(' ')}`
    }

    // عرض القائمة مع المتطلبات
    let menuCook = `
*1. ${listaComida[0]}*
- المتطلبات: دجاج (${user.premium ? '2' : '3'}) | فحم (1)
- الحالة: ${canCook({ ayam: user.premium ? 2 : 3, coal: 1 })}
━━━━━━━━━━━━━━━━━━━━
*2. ${listaComida[1]}*
- المتطلبات: دجاج (${user.premium ? '1' : '2'}) | فحم (${user.premium ? '1' : '2'})
- الحالة: ${canCook({ ayam: user.premium ? 1 : 2, coal: user.premium ? 1 : 2 })}
━━━━━━━━━━━━━━━━━━━━
*3. ${listaComida[3]}*
- المتطلبات: بقر (${user.premium ? '1' : '2'}) | فحم (${user.premium ? '3' : '6'})
- الحالة: ${canCook({ sapi: user.premium ? 1 : 2, coal: user.premium ? 3 : 6 })}
━━━━━━━━━━━━━━━━━━━━
*استخدم:* \`${usedPrefix + command} [اسم_الطبخة]\`
*مثال:* \`${usedPrefix + command} steak\`
`

    try {
        if (/masak|cook/i.test(command)) {
            const count = Math.max(parseInt(args[1]) || 1, 1)
            
            switch (type) {
                case 'ayambakar': // دجاج مشوي
                case 'دجاج_مشوي':
                    let req1 = { ayam: (user.premium ? 2 : 3) * count, coal: 1 * count }
                    if (user.ayam >= req1.ayam && user.coal >= req1.coal) {
                        user.ayam -= req1.ayam
                        user.coal -= req1.coal
                        user.ayambakar = (user.ayambakar || 0) + count
                        conn.reply(m.chat, `✅ *نجحت في طبخ ${count} ${listaComida[0]}!* بالهناء والشفاء.`, m)
                    } else conn.reply(m.chat, `❌ *المكونات غير كافية!* تحتاج إلى ${req1.ayam} دجاج و ${req1.coal} فحم.`, m)
                    break

                case 'steak': // ستيك
                case 'ستيك':
                    let req2 = { sapi: (user.premium ? 1 : 2) * count, coal: (user.premium ? 3 : 6) * count }
                    if (user.sapi >= req2.sapi && user.coal >= req2.coal) {
                        user.sapi -= req2.sapi
                        user.coal -= req2.coal
                        user.steak = (user.steak || 0) + count
                        conn.reply(m.chat, `✅ *نجحت في طبخ ${count} ${listaComida[3]}!* الرائحة مذهلة.`, m)
                    } else conn.reply(m.chat, `❌ *المكونات غير كافية!* تحتاج إلى ${req2.sapi} بقر و ${req2.coal} فحم.`, m)
                    break

                default:
                    await conn.sendMessage(m.chat, {
                        text: cocinar + menuCook,
                        contextInfo: {
                            externalAdReply: {
                                title: '🧑‍🍳 نظام الطبخ - GOKU BLACK',
                                body: `أهلاً بك يا ${name} في المطبخ الملكي`,
                                thumbnailUrl: 'https://telegra.ph/file/bb6768e019760933dadc7.jpg',
                                sourceUrl: 'https://whatsapp.com/channel/0029VajVvLh65yD79998vA1S',
                                mediaType: 1
                            }
                        }
                    }, { quoted: m })
            }
        }
    } catch (e) {
        console.log(e)
        conn.reply(m.chat, '❌ حدث خطأ في المطبخ، يرجى إبلاغ المطور.', m)
    }
}

handler.help = ['cook <item>']
handler.tags = ['rpg']
handler.command = /^(masak|cook|اطبخ|طبخ)$/i
handler.register = true

export default handler
