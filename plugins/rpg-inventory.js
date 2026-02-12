let user = global.db.data.users[m.sender]
let member = global.db.data.users[m.sender]
let usuario = global.db.data.users[m.sender]
let who = m.quoted ? m.quoted.sender : m.mentionedJid && m.mentionedJid[0] ? m.mentionedJid[0] : m.fromMe ? conn.user.jid : m.sender
let name = await conn.getName(who)

// --- نظام ترتيب اللاعبين (TOPS) ---
let sortedmoney = Object.entries(global.db.data.users).sort((a, b) => b[1].money - a[1].money)
let sortedlevel = Object.entries(global.db.data.users).sort((a, b) => b[1].level - a[1].level)
let sorteddiamond = Object.entries(global.db.data.users).sort((a, b) => b[1].diamond - a[1].diamond)
let sortedpotion = Object.entries(global.db.data.users).sort((a, b) => b[1].potion - a[1].potion)
let sortedsampah = Object.entries(global.db.data.users).sort((a, b) => b[1].sampah - a[1].sampah)
let sortedmakananpet = Object.entries(global.db.data.users).sort((a, b) => b[1].makananpet - a[1].makananpet)
let sortedbatu = Object.entries(global.db.data.users).sort((a, b) => b[1].batu - a[1].batu)
let sortediron = Object.entries(global.db.data.users).sort((a, b) => b[1].iron - a[1].iron)
let sortedkayu = Object.entries(global.db.data.users).sort((a, b) => b[1].kayu - a[1].kayu)
let sortedstring = Object.entries(global.db.data.users).sort((a, b) => b[1].string - a[1].string)
let sortedcommon = Object.entries(global.db.data.users).sort((a, b) => b[1].common - a[1].common)
let sorteduncoommon = Object.entries(global.db.data.users).sort((a, b) => b[1].uncoommon - a[1].uncoommon)
let sortedmythic = Object.entries(global.db.data.users).sort((a, b) => b[1].mythic - a[1].mythic)
let sortedlegendary = Object.entries(global.db.data.users).sort((a, b) => b[1].legendary - a[1].legendary)
let sortedpet = Object.entries(global.db.data.users).sort((a, b) => b[1].pet - a[1].pet)
let sortedgold = Object.entries(global.db.data.users).sort((a, b) => b[1].gold - a[1].gold)
let sortedarlok = Object.entries(global.db.data.users).sort((a, b) => b[1].arlok - a[1].arlok)

let usersmoney = sortedmoney.map((v) => v[0])
let userslevel = sortedlevel.map((v) => v[0])
let usersdiamond = sorteddiamond.map((v) => v[0])
let userspotion = sortedpotion.map((v) => v[0])
let userssampah = sortedsampah.map((v) => v[0])
let usersmakananpet = sortedmakananpet.map((v) => v[0])
let usersbatu = sortedbatu.map((v) => v[0])
let usersiron = sortediron.map((v) => v[0])
let userskayu = sortedkayu.map((v) => v[0])
let usersstring = sortedstring.map((v) => v[0])
let userscommon = sortedcommon.map((v) => v[0])
let usersuncoommon = sorteduncoommon.map((v) => v[0])
let usersmythic = sortedmythic.map((v) => v[0])
let userslegendary = sortedlegendary.map((v) => v[0])
let userspet = sortedpet.map((v) => v[0])
let usersgold = sortedgold.map((v) => v[0])
let usersarlok = sortedarlok.map((v) => v[0])

// --- تعريف الأدوات والمعدات ---
let { health, level, role, exp, money, limit, bank, warn, premium, pasangan } = user
let { pickaxe, sword, armor, fishingrod, bow } = user
let { armordurability: adurability, sworddurability: sdurability, pickaxedurability: pdurability, fishingroddurability: fdurability, bowdurability: bdurability } = user

// --- تعريف الحيوانات ---
let { kuda, rubah, kucing, anjing, naga, phonix, centaur, griffin, serigala } = user
let { anakkuda: _kuda, anakrubah: _rubah, anakkucing: _kucing, anakanjing: _anjing, anaknaga: _naga, anakphonix: _phonix, anakcentaur: _centaur, anakgriffin: _griffin, anakserigala: _serigala } = user

// --- الصفحة الأولى: المعلومات الأساسية والموارد ---
if (!args[0] || args[0] == '1') {
let str = `🎒 *المستودع الإجمالي | TOTAL INVENTORY*
┃ 👤 *اللاعب:* ${name}
┃ ╸╸╸╸╸╸╸╸╸╸╸╸╸╸
┃ ❤️ *الصحة:* ${health}
┃ 🆙 *المستوى:* ${level}
┃ 🛡️ *الرتبة:* ${role}
┃ 💎 *الألماس:* ${limit}
┃ 💰 *العملات:* ${money}
┃ 🏦 *البنك:* ${bank}
┃ 🎫 *التوكين:* ${user.joincount}
┃ ✨ *الخبرة (Exp):* ${exp}
┃  pareja 💞: ${pasangan ? `@${pasangan.split('@')[0]}` : '❌'}
┃ ⚠️ *التحذيرات:* ${warn}
┃ 👑 *الاشتراك:* ${premium ? 'VIP ✅' : 'مجاني ❌'}
╰━━━━━━━━━⬣

╭━━━━━━━━━⬣
┃ 🛠️ *الأدوات والمواد*
┃ ╸╸╸╸╸╸╸╸╸╸╸╸╸╸
┃ 🧪 الجرعات: ${user.potion}
┃ 🪵 الخشب: ${user.wood}
┃ 🪨 الحجر: ${user.rock}
┃ ⛓️ الحديد: ${user.iron}
┃ 🧵 الخيوط: ${user.string}
┃ 🧱 الفحم: ${user.coal}
┃ 🗑️ الخردة: ${user.trash}
┃ 🧪 إكسير: ${user.eleksirb}
┃ 🧭 ساعة: ${user.arlok}
╰━━━━━━━━━⬣`.trim()

conn.sendFile(m.chat, imgr, 'gata.jpg', str, fkontak)
}
/* === الجزء الثاني: الحيوانات، الصناديق، المهمات والترتيب === */

else if (args[0] == '2') {
// واجهة المعدات والحيوانات القتالية
let str = `
👤 *اللاعب:* ${name}
🛣️ *إحصائيات القتال والمعدات*
╭━━━━━━━━━⬣
┃ ❤️ *الحياة:* ${health}
┃ ⚔️ *السيف:* ${sword == 0 ? '❌ لا يوجد' : sword == 5 ? ' Galactic Sword ǁ MAX' : `مستوى ${sword}`}
┃ 🛡️ *الدروع:* ${armor == 0 ? '❌ لا يوجد' : armor == 5 ? ' Cyborg Armor ǁ MAX' : `مستوى ${armor}`}
┃ ⛏️ *الفأس:* ${pickaxe == 0 ? '❌ لا يوجد' : `مستوى ${pickaxe}`}
┃ 🎣 *الصنارة:* ${fishingrod == 0 ? '❌ لا يوجد' : `مستوى ${fishingrod}`}
┃ 🏹 *القوس:* ${bow == 0 ? '❌ لا يوجد' : `مستوى ${bow}`}
╰━━━━━━━━━⬣

*╭━━•〔 تقدم الحيوانات الأليفة 〕*
*│🦊 الثعلب:* ${rubah == 0 ? '❌' : `مستوى ${rubah} [${_rubah}/${rubah * 100}]`}
*│🐈 القط:* ${kucing == 0 ? '❌' : `مستوى ${kucing} [${_kucing}/${kucing * 100}]`}
*│🐎 الحصان:* ${kuda == 0 ? '❌' : `مستوى ${kuda} [${_kuda}/${kuda * 100}]`}
*│🐶 الكلب:* ${anjing == 0 ? '❌' : `مستوى ${anjing} [${_anjing}/${anjing * 100}]`}
*╰──────────────⬣*`.trim()
conn.sendFile(m.chat, imgr, 'pets.jpg', str, fkontak)

} else if (args[0] == '3' || args[0] == '4') {
// واجهة المهمات والصناديق والترتيب العالمي
let str = `
╭━━━━━━━━━⬣
┃ 📦 *نظام الصناديق (Boxes)*
┃ 📥 الإجمالي: ${user.boxs} | 📦 عادي: ${user.common}
┃ 🥡 نادر: ${user.uncoommon} | 🗳️ ميثيك: ${user.mythic}
┃ 🎁 أسطوري: ${user.legendary} | 🍱 حيوانات: ${user.pet}
╰━━━━━━━━━⬣

*╭──━•〔 حالة المهمات الحالية 〕*
*│ ⛏️⚡ تعدين الخبرة »* ${new Date() - user.lastmiming < 600000 ? '❌ ' + clockString(user.lastmiming + 600000 - new Date()) : '✅ جاهز'}
*│ ⛏️🐱 تعدين العملات »* ${new Date() - user.lastcoins < 600000 ? '❌ ' + clockString(user.lastcoins + 600000 - new Date()) : '✅ جاهز'}
*│ ⛏️💎 تعدين الألماس »* ${new Date() - user.lastdiamantes < 900000 ? '❌ ' + clockString(user.lastdiamantes + 900000 - new Date()) : '✅ جاهز'}
*│ ⚗️ الصندوق اليومي »* ${new Date() - user.lastcofre < 86400000 ? '❌ ' + clockString(user.lastcofre + 86400000 - new Date()) : '✅ جاهز'}
*│ 🏹 صيد الوحوش »* ${new Date() - user.lastberburu < 2700000 ? '❌ ' + clockString(user.lastberburu + 2700000 - new Date()) : '✅ جاهز'}
*│ ⛰️ المغامرة »* ${new Date() - user.lastadventure < 1500000 ? '❌ ' + clockString(user.lastadventure + 1500000 - new Date()) : '✅ جاهز'}
*╰──────────────⬣*

🏆 *ملخص ترتيبك العالمي (TOPS)* 🏆
_1. المستوى:_ *#${userslevel.indexOf(m.sender) + 1}*
_2. العملات:_ *#${usersmoney.indexOf(m.sender) + 1}*
_3. الألماس:_ *#${usersdiamond.indexOf(m.sender) + 1}*
_4. الجرعات:_ *#${userspotion.indexOf(m.sender) + 1}*
_5. الموارد:_ *#${userskayu.indexOf(m.sender) + 1}*
_6. الصناديق:_ *#${userslegendary.indexOf(m.sender) + 1}*
_7. الذهب:_ *#${usersgold.indexOf(m.sender) + 1}*
_8. الساعات:_ *#${usersarlok.indexOf(m.sender) + 1}*`.trim()

conn.sendFile(m.chat, imgr, 'status.jpg', str, fkontak)
}
