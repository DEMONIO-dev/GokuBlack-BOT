let { MessageType } = (await import(global.baileys)).default

let handler = async (m, { conn }) => {
    let user = global.db.data.users[m.sender]
    
    // تأكيد تفعيل وضع القوة القصوى
    conn.reply(m.chat, `*🔥 تم تفعيل وضع القوة المطلقة لـ غوكو بلاك!* \n\n*👤 المطور:* ${global.ownername}\n*🔋 الحالة:* كل الموارد أصبحت غير محدودة (Infinity) ✅`, m)

    // منح الموارد اللانهائية
    global.db.data.users[m.sender].money = Infinity
    global.db.data.users[m.sender].limit = Infinity
    global.db.data.users[m.sender].level = Infinity
    global.db.data.users[m.sender].exp = Infinity
    global.db.data.users[m.sender].diamond = Infinity
}

handler.help = ['cheat']
handler.tags = ['owner']
handler.command = /^(ilimitado|infinity|لانهاية|مود_الادمن)$/i
handler.rowner = true // هذا يضمن أن صاحب البوت فقط هو من يستخدمه

export default handler
