let handler = async (m, {conn, args, command, usedPrefix}) => {
    let response = args.join(' ').split('|')
    
    // رسالة التحقق من النص
    if (!args[0]) throw `🌑 *لـم تـكـتـب الـنـص الـمـطلـوب!* 🌑\n\n*اسـتـخدم الأمـر كـالـتـالي:* \n💫 *${usedPrefix + command} [النص]*\n\n*مثال:* \n💫 *${usedPrefix + command} Goku Black*`

    // إعداد فكونتاك (رسالة وهمية لإعطاء فخامة للأمر)
    const fkontak = {
        key: { participants: '0@s.whatsapp.net', remoteJid: 'status@broadcast', fromMe: false, id: 'GokuBlack' },
        message: { contactMessage: { vcard: `BEGIN:VCARD\nVERSION:3.0\nN:Sy;Bot;;;\nFN:y\nitem1.TEL;waid=${m.sender.split('@')[0]}:${m.sender.split('@')[0]}\nitem1.X-ABLabel:Ponsel\nEND:VCARD` } },
        participant: '0@s.whatsapp.net'
    }

    // رسالة الانتظار الموحدة
    const waitMsg = '🌑 *جـاري اسـتـدعاء قـوة الـتـأثـيـر... انـتـظـر قـلـيلاً* 🥊'

    try {
        let res;
        await conn.reply(m.chat, waitMsg, fkontak, m)

        // معالجة الأوامر المختلفة
        if (command == 'logohacker') {
            res = `https://api.lolhuman.xyz/api/ephoto1/anonymhacker?apikey=${Key360}&text=${response[0]}`
        }
        if (command == 'aovwallpaper') {
            res = `https://api.lolhuman.xyz/api/ephoto1/aovwall?apikey=${Key360}&text=${response[0]}`
        }
        if (command == 'logofreefire') {
            res = `https://api.lolhuman.xyz/api/ephoto1/freefire?apikey=${Key360}&text=${response[0]}`
        }
        if (command == 'meme1') {
            res = `https://api.lolhuman.xyz/api/meme4?apikey=${Key360}&text=${response[0]}`
        }
        if (command == 'meme2') {
            res = `https://api.lolhuman.xyz/api/creator/kannagen?apikey=${Key360}&text=${response[0]}`
        }
        if (command == 'boom') {
            res = `https://violetics.pw/api/ephoto360/boom-comic?apikey=${Key360}&text=${response[0]}`
        }
        if (command == 'graffiticartoon') {
            res = `https://violetics.pw/api/ephoto360/cartoon-graffiti?apikey=${Key360}&text=${response[0]}`
        }
        if (command == 'girlgamer') {
            res = `https://violetics.pw/api/ephoto360/cute-girl-gamer?apikey=${Key360}&text=${response[0]}`
        }
        if (command == 'firework') {
            res = `https://violetics.pw/api/ephoto360/firework-effect?apikey=${Key360}&text=${response[0]}`
        }
        if (command == 'birthdaycake' || command == 'birthdaycake2' || command == 'birthdaycake3') {
            let type = command == 'birthdaycake' ? '' : command == 'birthdaycake2' ? '10' : '2'
            res = `https://violetics.pw/api/ephoto360/birthday-cake${type}?apikey=${Key360}&text=${response[0]}`
        }
        if (command == 'facebooksilverplay') {
            res = `https://violetics.pw/api/ephoto360/facebook-silver-play-button?apikey=${Key360}&text=${response[0]}`
        }
        if (command == 'facebooksilverplay2') {
            res = `https://violetics.pw/api/ephoto360/facebook-gold-play-button?apikey=${Key360}&text=${response[0]}`
        }
        if (command == 'neonsantin') {
            res = `https://violetics.pw/api/ephoto360/neon-satin?apikey=${Key360}&text=${response[0]}`
        }
        if (command == 'womenday') {
            res = `https://violetics.pw/api/ephoto360/women-day?apikey=${Key360}&text=${response[0]}`
        }
        if (command == 'summerysand') {
            res = `https://violetics.pw/api/ephoto360/summerysand?apikey=${Key360}&text=${response[0]}`
        }
        if (command == 'wetglass') {
            res = `https://violetics.pw/api/ephoto360/wet-glass?apikey=${Key360}&text=${response[0]}`
        }
        if (command == 'mylove') {
            res = `https://violetics.pw/api/ephoto360/my-love?apikey=${Key360}&text=${response[0]}`
        }
        if (command == 'pikachu') {
            res = `https://violetics.pw/api/ephoto360/pikachu?apikey=${Key360}&text=${response[0]}`
        }
        if (command == 'gold') {
            res = `https://violetics.pw/api/ephoto360/gold-effect?apikey=${Key360}&text=${response[0]}`
        }
        if (command == 'handlove') {
            res = `https://violetics.pw/api/ephoto360/hand-love?apikey=${Key360}&text=${response[0]}`
        }
        if (command == 'heartcup') {
            res = `https://violetics.pw/api/ephoto360/heart-cup?apikey=${Key360}&text=${response[0]}`
        }
        if (command == 'heartflashlight') {
            res = `https://violetics.pw/api/ephoto360/heart-flashlight?apikey=${Key360}&text=${response[0]}`
        }

        // إرسال الصورة النهائية مع التوقيع
        await conn.sendFile(m.chat, res, 'logo.jpg', '✅ *تـم صـنـع الـشـعـار بـنـجـاح!!*\n\n> 𝐃𝐄𝐌𝐎𝐍𝐈𝐎 🌑 𝐆𝐎𝐊𝐔 𝐁𝐋𝐀𝐂𝐊', m)

    } catch (e) {
        console.log(e)
        conn.reply(m.chat, '❌ *حـدث خـطـأ! ربـمـا مـفـتـاح الـ API مـتـعـطل أو الـنـص غـيـر مـدعـوم.*', fkontak, m)
    }
}

handler.command = /^(logohacker|logofreefire|meme1|meme2|aovwallpaper|wetglass|summerysand|womenday|neonsantin|facebooksilverplay|facebooksilverplay2|birthdaycake|birthdaycake2|birthdaycake3|boom|graffiticartoon|girlgamer|mylove|pikachu|firework|gold|handlove|heartcup|heartflashlight)$/i

export default handler
