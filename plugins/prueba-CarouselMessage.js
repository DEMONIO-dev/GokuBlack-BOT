// نظام الرسائل الدوارة (Carousel) المتقدم لـ GOKU BLACK BOT MD
let handler = async (m, { conn, usedPrefix, command, text }) => {

    // 1. تعريف القوائم (Sections) التي تظهر عند الضغط على أزرار القائمة
    const sections = [
        {
            title: '📜 الأقسام المتاحة',
            rows: [
                { header: 'القسم الأول', title: 'القائمة الأساسية 🏠', description: 'العودة للقائمة الرئيسية', id: usedPrefix + 'menu' },
                { header: 'القسم الثاني', title: 'معلومات البوت 🤖', description: 'تعرف على GOKU BLACK BOT MD', id: usedPrefix + 'infobot' },
                { header: 'القسم الثالث', title: 'المطور 👑', description: 'تواصل مع DEMONIO', id: usedPrefix + 'owner' }
            ]
        }
    ]

    // 2. بناء صفحات الكاروسيل (Carousel Messages)
    const messages = [
        [
            // الصفحة الأولى
            'مرحباً بك في عالم GOKU BLACK ⚡\n\nهذا البوت صمم خصيصاً ليمنحك أفضل تجربة في عالم واتساب.', 
            'المالك: DEMONIO', 
            'https://telegra.ph/file/24b24c495b5384b218b2f.jpg', // صورة الصفحة 1
            [
                ['القائمة 📋', usedPrefix + 'menu'], // زر عادي
                ['الدعم 🛠️', usedPrefix + 'report']
            ],
            [['كود المطور'], ['نسخ الرابط']], // نصوص للنسخ السريع
            [
                ['قناتنا 📢', 'https://chat.whatsapp.com/LhLndmHCHY6AiP63N46jT6'], // رابط خارجي
                ['الموقع 🌐', 'https://example.com']
            ],
            [
                ['عرض القائمة 📑', sections] // زر يفتح القائمة المعرفة بالأعلى
            ]
        ],
        [
            // الصفحة الثانية
            'سرعة البرق واستقرار دائم 🚀\n\nيتم تحديث الأنظمة باستمرار لضمان عمل كافة الأوامر بكفاءة.',
            'GOKU BLACK BOT MD', 
            'https://telegra.ph/file/e9239fa926d3a2ef48df2.jpg', // صورة الصفحة 2
            [
                ['الأوامر المتقدمة ⚙️', usedPrefix + 'advanced'],
                ['حالة السيرفر 🖥️', usedPrefix + 'ping']
            ],
            [['GOKU-BLACK-BOT'], ['VERSION-2.0']],
            [
                ['رابط المطور 👑', 'https://wa.me/593968263524']
            ],
            [
                ['خيارات إضافية ✨', sections]
            ]
        ]
    ]

    // إرسال الكاروسيل
    await conn.sendCarousel(
        m.chat, 
        'اختر من الخيارات أدناه للتفاعل مع البوت:', // نص الرسالة العلوي
        'GOKU BLACK BOT MD • DEMONIO', // الفوتر السفلي
        '⚡ مركز التحكم ⚡', // عنوان الكاروسيل
        messages, 
        m
    )
}

handler.help = ['carousel']
handler.tags = ['main']
handler.command = /^(carousel|كاروسيل|عرض)$/i

export default handler
