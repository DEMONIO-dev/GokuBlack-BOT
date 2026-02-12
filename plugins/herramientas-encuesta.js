let handler = async (m, {conn, text, args, usedPrefix, command}) => {
    let opciones = text.split('|')

    // إذا لم يتم إدخال موضوع الاستطلاع
    if (!opciones[0]) {
        return m.reply(`*⚠️ تنبيه:* يرجى استخدام الأمر بالطريقة الصحيحة:\n\n*${usedPrefix + command} موضوع الاستطلاع|الخيار1|الخيار2|الخيار3...*`)
    }

    // إذا تم إدخال الموضوع ولم يتم إدخال خيارات
    if (!opciones[1]) {
        return m.reply(`*⚠️ تنبيه:* يجب إضافة خيارين على الأقل للاستطلاع.\n\n*مثال:* ${usedPrefix + command} من الأقوى؟|غوكو|فيجيتا|بيروس`)
    }

    // التحقق من عدد الخيارات (الحد الأقصى 12)
    if (opciones.length > 13) {
        return m.reply('*❌ خطأ:* الحد الأقصى للخيارات هو *12* فقط!')
    }

    let pregunta = opciones[0]
    let respuestas = opciones.slice(1)

    // المنشن الظاهر لاسم الشخص الذي أنشأ الاستطلاع
    let mensaje = `📊 استطلاع رأي بواسطة:\n*منشن: @${m.sender.split('@')[0]}*\n\n*📌 الموضوع:* ${pregunta}`

    await conn.sendMessage(m.chat, {
        poll: {
            name: mensaje,
            values: respuestas,
            selectableCount: 1
        },
        mentions: [m.sender]
    }, { quoted: m })
}

handler.help = ['poll <موضوع|خيار1|خيار2>']
handler.tags = ['group']
// إضافة "تصويت" و "استطلاع" كأوامر عربية
handler.command = ['poll', 'encuesta', 'crearencuesta', 'startpoll', 'تصويت', 'استطلاع']

export default handler
