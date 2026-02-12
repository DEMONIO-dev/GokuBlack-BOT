let handler = async (m, {conn, usedPrefix, command, text}) => {
    let enc = {
        a: '•-', b: '-•••', c: '-•-•', d: '-••', e: '•', f: '••-•', g: '--•', h: '••••',
        i: '••', j: '•---', k: '-•-', l: '•-••', m: '--', n: '-•', o: '---', p: '•--•',
        q: '--•-', r: '•-•', s: '•••', t: '-', u: '••-', v: '•••-', w: '•--', x: '-••-',
        y: '-•--', z: '--••', 0: '-----', 1: '•----', 2: '••---', 3: '•••--', 4: '••••-',
        5: '•••••', 6: '-••••', 7: '--•••', 8: '---••', 9: '----•', '?': '••--••',
        '!': '-•-•--', '.': '•-•-•-', ',': '--••--', ';': '-•-•-•', ':': '---•••',
        '+': '•-•-•', '-': '-••••-', '/': '-••-•', '=': '-•••-', ' ': '/'
    }

    let dec = Object.fromEntries(Object.entries(enc).map(([k, v]) => [v, k]))

    if (!text) return m.reply(`*⚠️ تنبيه:* يرجى تحديد العملية والنص.\n\n*مثال للتشفير:*\n*${usedPrefix + command} تشفير أهلاً*\n\n*مثال لفك التشفير:*\n*${usedPrefix + command} فك_تشفير •••• --- •-•• •-*\n\n> *GOKU BLACK BOT MD*`)

    let args = text.split(' ')
    let action = args[0].toLowerCase()
    let input = args.slice(1).join(' ')

    if (action === 'تشفير' || action === 'encode') {
        let str = input.toLowerCase()
        let output = ''
        for (let i of str) {
            output += (enc[i] ? enc[i] + ' ' : i)
        }
        return m.reply(output.trim())

    } else if (action === 'فك_تشفير' || action === 'decode') {
        let str = input.replace(/[.]/g, '•')
        let output = ''
        for (let i of str.split(' ')) {
            output += (dec[i] ? dec[i] : i)
        }
        return m.reply(output)

    } else {
        return m.reply(`*⚠️ خطأ:* استخدم \`تشفير\` أو \`فك_تشفير\` قبل النص.\n\n*مثال:* ${usedPrefix + command} تشفير Hello`)
    }
}

handler.help = ['morse <تشفير|فك_تشفير>']
handler.tags = ['tools']
// إضافة "مورس" كأمر عربي
handler.command = /^(morse|morce|مورس)$/i
handler.money = 40

export default handler
