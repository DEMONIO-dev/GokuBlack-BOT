// مطور بواسطة: DEMONIO-dev لـ GOKU BLACK BOT MD
let handler = (m) => m
handler.all = async function (m) {
    let chat = global.db.data.chats[m.chat]
    
    // تجاهل البوتات لعدم حدوث حلقة مفرغة
    if (m.isBot || m.sender.includes('bot') || m.sender.includes('Bot')) return true
    if (chat.isBanned) return

    // إضافة عملات وخبرة عند التفاعل (تفاعل نشط)
    global.db.data.users[m.sender].money += 50
    global.db.data.users[m.sender].exp += 50

    if (m.fromMe) return !0
    if (!db.data.chats[m.chat].audios) return

    // خريطة الردود الصوتية (تم تعريب الكلمات المفتاحية مع الحفاظ على الروابط)
    const audioMap = [
        {regex: /^أبشر|حاضر|من عيوني|master$/i, url: 'https://qu.ax/xynz.mp3'},
        {regex: /^أرا أرا|ارا ارا|ara ara$/i, url: 'https://qu.ax/PPgt.mp3'},
        {regex: /(ترحيب|أهلاً|اهلا|نورت|bienvenido)/gi, url: 'https://qu.ax/cUYg.mp3'},
        {regex: /^صباح الخير|يا فتاح يا عليم|buen día$/i, url: 'https://qu.ax/GoKq.mp3'},
        {regex: /^(قتال|مبارزة|ضرب|pelea)$/i, url: 'https://qu.ax/hRuU.mp3'},
        {regex: /^(تنبيه|تحذير|fbi|cia|nasa)$/i, url: 'https://qu.ax/Syg.mp3'},
        {regex: /^(قوي|أسطورة|god|🤜|🤛)$/i, url: 'https://qu.ax/lhzq.mp3'},
        {regex: /^(نوم|تصبح على خير|Zzzz|😴|💩)$/i, url: 'https://qu.ax/KkSZ.mp3'},
        {regex: /^(قوانين|اقرأ|قانون|reglas)$/i, url: 'https://qu.ax/fwek.mp3'},
        {regex: /^(مجهول|هاكر|anonymous|anónimo)$/i, url: 'https://qu.ax/MWJz.mp3'},
        {regex: /^(تحفيز|حكم|☘️)$/i, url: 'https://qu.ax/MXnK.mp3'},
        {regex: /^(حزين|زعلان|💔|😕|😟)$/i, url: 'https://qu.ax/VrjA.mp3'},
        {regex: /^(غبي|أحمق|تيس|idiota|🙄)$/i, url: 'https://qu.ax/SUHo.mp3'},
        {regex: /^(غوكو|جوكو|منحرف|😈|👿|👉👌)$/i, url: 'https://qu.ax/CUmZ.mp3'},
        {regex: /^(بوت زفت|بوت غبي|bot de mierda)$/i, url: 'https://qu.ax/UEZQ.mp3'},
        {regex: /^(طرد|بان|حظر|baneado)$/i, url: 'https://qu.ax/SJJt.mp3'},
        {regex: /^مساء الخير|تصبحون على خير$/i, url: 'https://qu.ax/TTfs.mp3'},
        {regex: /^عيد ميلاد سعيد|مبروك$/i, url: 'https://qu.ax/UtmZ.mp3'},
        {regex: /^فخامة|فخم$/i, url: 'https://qu.ax/hapR.mp3'},
        {regex: /(سياق|وش السالفة|سالفة|contexto)/gi, url: 'https://qu.ax/YBzh.mp3'},
        {regex: /(بيكاشو|بيكا|pika|pica)/gi, url: 'https://qu.ax/wbAf.mp3'},
        {regex: /(بوكيمون|pokemon)/gi, url: 'https://qu.ax/kWLh.mp3'},
        {regex: /(تكلم معي|كلمني|hablame)/gi, url: 'https://qu.ax/uQqA.mp3'},
        {regex: /(خفت|خوف|مرعب|miedo)/gi, url: 'https://qu.ax/FAVP.mp3'},
        {regex: /(كذاب|تخدعني|engańe)/gi, url: 'https://qu.ax/yTid.mp3'},
        {regex: /(شرطة|توقف|قف|detenido)/gi, url: 'https://qu.ax/UWqX.mp3'},
        {regex: /(سؤال|استفسار|pregunta)/gi, url: 'https://qu.ax/NHOM.mp3'},
        {regex: /(نكتة|اضحكني|chiste)/gi, url: 'https://qu.ax/MSiQ.mp3'},
        {regex: /(:V|:v|v:)/gi, url: 'https://qu.ax/cxDg.mp3'},
        {regex: /(فري فاير|freefire)/gi, url: 'https://qu.ax/Dwqp.mp3'},
        {regex: /(انتظر|اصبر|aguanta)/gi, url: 'https://qu.ax/Qmz.mp3'},
        {regex: /(الجمعة|يوم الجمعة)/gi, url: 'https://qu.ax/LcdD.mp3'},
        {regex: /(وينك|وين|donde)/gi, url: 'https://qu.ax/kCWg.mp3'},
        {regex: /(أغنية|غني|bebesita)/gi, url: 'https://qu.ax/Ouwp.mp3'},
        {regex: /(هلا|هاي|hey|HEY)/gi, url: 'https://qu.ax/AaBt.mp3'},
        {regex: /(أحبك|احبك|te amo)/gi, url: 'https://qu.ax/rGdn.mp3'},
        {regex: /(أنا حزين|مكتئب|triste)/gi, url: 'https://qu.ax/QSyP.mp3'},
        {regex: /(بطة|بطط|un pato)/gi, url: 'https://qu.ax/pmOm.mp3'},
        {regex: /(ماذا|كيف|wtf|WTF)/gi, url: 'https://qu.ax/aPtM.mp3'}
    ]

    // البحث عن تطابق
    let matchedAudio = audioMap.find((audio) => audio.regex.test(m.text))

    if (matchedAudio) {
        try {
            // إظهار أن البوت "يسجل مقطع صوتي"
            this.sendPresenceUpdate('recording', m.chat)
            
            // إرسال المقطع الصوتي
            await this.sendMessage(m.chat, {
                audio: { url: matchedAudio.url },
                fileName: 'error.mp3',
                mimetype: 'audio/mp4',
                ptt: true,
                contextInfo: {
                    externalAdReply: {
                        showAdAttribution: false,
                        title: 'GOKU BLACK BOT MD',
                        body: 'By: DEMONIO-dev',
                        mediaType: 1,
                        sourceUrl: 'https://github.com/DEMONIO-dev',
                        thumbnailUrl: 'https://telegra.ph/file/aea15921a50814cf331ae.jpg'
                    }
                }
            }, { quoted: m })
        } catch (e) {
            console.error('Error in Audio Responder:', e)
        }
    }

    return !0
}
export default handler
