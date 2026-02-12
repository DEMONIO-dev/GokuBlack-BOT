const handler = async (m, { conn, command, args }) => {
    let user = global.db.data.users[m.sender]

    // --- قسم الإيداع (Deposit) ---
    if (command == 'dep' || command == 'depositar' || command == 'إيداع') {
        if (!args[0]) return m.reply(`*💎 يرجى إدخال الكمية التي تريد إيداعها في حسابك البنكي.*\n*مثال:* \`.dep 10\` أو \`.dep --all\``)
        
        if (args[0] == '--all') {
            let count = parseInt(user.limit)
            if (count <= 0) return m.reply('*😿 محفظتك فارغة تماماً، لا يوجد ألماس لإيداعه!*')
            user.limit -= count * 1
            user.banco += count * 1
            await m.reply(`*[ 🏦 ] تم إيداع جميع ألماسك (${count}) في البنك بنجاح.*`)
            return !0
        }

        if (isNaN(args[0])) return m.reply('[ ⚠️ ] *يرجى إدخال رقم صالح للكمية!*')
        let count = parseInt(args[0])
        if (count <= 0) return m.reply('*⚠️ يجب أن تكون الكمية أكثر من 0!*')
        if (user.limit < count) return m.reply(`*😾 لا تملك هذا القدر من الألماس! رصيدك الحالي في المحفظة هو: ${user.limit} 💎*`)

        user.limit -= count * 1
        user.banco += count * 1
        await m.reply(`*[ 🏦 ] تم إيداع ${count} ألماس 💎 في البنك بنجاح.*`)
    }

    // --- قسم السحب (Withdraw) ---
    if (command == 'retirar' || command == 'toremove' || command == 'سحب') {
        if (!args[0]) return m.reply('[ ⚠️ ] *يرجى إدخال الكمية التي تريد سحبها من البنك.*')
        
        if (args[0] == '--all') {
            let count = parseInt(user.banco)
            if (count <= 0) return m.reply('*👻 حسابك البنكي فارغ تماماً! لا يوجد ما يمكن سحبه.*')
            user.banco -= count * 1
            user.limit += count * 1
            await m.reply(`*[ 🏦 ] تم سحب جميع رصيدك (${count}) من البنك بنجاح.*`)
            return !0
        }

        if (isNaN(args[0])) return m.reply('*⚠️ الكمية يجب أن تكون رقماً صالحاً!*')
        let count = parseInt(args[0])
        if (count <= 0) return m.reply('*⚠️ يجب أن تكون الكمية أكثر من 0!*')
        if (user.banco < count) return m.reply(`*💸 لا تملك هذا المبلغ في البنك! رصيدك البنكي الحالي هو: ${user.banco} 💎*`)

        user.banco -= count * 1
        user.limit += count * 1
        await m.reply(`*[ 🏦 ] تم سحب ${count} ألماس 💎 من البنك إلى محفظتك.*`)
    }
}

handler.help = ['dep', 'retirar']
handler.tags = ['econ']
handler.command = /^(dep|depositar|retirar|toremove|إيداع|سحب)$/i
handler.register = true

export default handler
