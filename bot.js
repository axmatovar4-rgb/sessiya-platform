// SESSIYA BOT - Telegram Bot Buyruqlari
// Bu faylni alohida ishga tushiramiz

require('dotenv').config();
const https = require('https');

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

// Telegram Bot API ga so'rov yuborish
function sendMessage(chatId, text, options = {}) {
  const data = JSON.stringify({
    chat_id: chatId,
    text: text,
    parse_mode: 'HTML',
    ...options
  });

  const req = https.request({
    hostname: 'api.telegram.org',
    path: `/bot${BOT_TOKEN}/sendMessage`,
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': data.length
    }
  }, (res) => {
    console.log(`Status: ${res.statusCode}`);
  });

  req.on('error', (error) => {
    console.error('Xato:', error);
  });

  req.write(data);
  req.end();
}

// Yangilanishlarni olish
function getUpdates(offset = 0) {
  https.get(`https://api.telegram.org/bot${BOT_TOKEN}/getUpdates?offset=${offset}`, (res) => {
    let data = '';

    res.on('data', (chunk) => {
      data += chunk;
    });

    res.on('end', () => {
      try {
        const response = JSON.parse(data);
        
        if (response.ok && response.result.length > 0) {
          response.result.forEach(update => {
            handleUpdate(update);
          });
          
          // Keyingi yangilanishlar uchun offset ni o'rnatish
          const lastUpdate = response.result[response.result.length - 1];
          setTimeout(() => getUpdates(lastUpdate.update_id + 1), 1000);
        } else {
          setTimeout(() => getUpdates(offset), 1000);
        }
      } catch (error) {
        console.error('JSON parse xato:', error);
        setTimeout(() => getUpdates(offset), 1000);
      }
    });
  }).on('error', (error) => {
    console.error('Yangilanishlarni olishda xato:', error);
    setTimeout(() => getUpdates(offset), 5000);
  });
}

// Yangilanishlarni qayta ishlash
function handleUpdate(update) {
  if (update.message && update.message.text) {
    const chatId = update.message.chat.id;
    const text = update.message.text;
    const firstName = update.message.from.first_name;

    console.log(`Xabar: ${text} - ${firstName}`);

    // Buyruqlarga javob
    switch (text) {
      case '/start':
        sendMessage(chatId, 
          `🎓 <b>Assalomu aleykum, ${firstName}!</b>\n\n` +
          `<b>SESSIYA BOT</b>ga xush kelibsiz!\n\n` +
          `📚 Lotin tili va tibbiyot terminologiyasi fanidan tayyorlanish platformasi.\n\n` +
          `<b>Platformadan foydalanish:</b>\n` +
          `👇 Pastdagi <b>Menu tugmachasini</b> bosing yoki\n` +
          `📱 /app buyrug'ini yuboring\n\n` +
          `<b>Mavjud testlar:</b>\n` +
          `📚 1-SLAYD - Lotin tili fanidan yakuniy savollar\n` +
          `📖 2-SLAYD - Variant-31\n` +
          `📝 3-SLAYD - Lotin tili va tibbiyot terminologiyasi\n\n` +
          `<b>Boshqa buyruqlar:</b>\n` +
          `/help - Yordam\n` +
          `/about - Platforma haqida\n` +
          `/stats - Sizning statistikangiz\n\n` +
          `📊 Testlarni topshiring va TOP-3 reytingga kirishing!`
        );
        break;

      case '/help':
        sendMessage(chatId,
          `📖 <b>Yordam</b>\n\n` +
          `<b>SESSIYA BOT</b> - Lotin tili imtihoniga tayyorlanish platformasi.\n\n` +
          `<b>Qanday foydalanish:</b>\n` +
          `1️⃣ Pastdagi Menu tugmachasini bosing\n` +
          `2️⃣ Mini App ochiladi\n` +
          `3️⃣ Test kategoriyasini tanlang\n` +
          `4️⃣ Qoidalarni o'qing va testni boshlang\n` +
          `5️⃣ Har bir savol uchun 30 soniya vaqt\n` +
          `6️⃣ Javobingizni tanlang\n` +
          `7️⃣ Testni yakunlang va sertifikat oling!\n\n` +
          `⚠️ <b>Muhim:</b> Test paytida boshqa ilovaga o'tsangiz, test bekor qilinadi!\n\n` +
          `🏆 <b>Sertifikatlar:</b>\n` +
          `🔴 Qizil (0-59%)\n` +
          `🔵 Kök (60-84%)\n` +
          `🏆 Oltin (85-100%)\n\n` +
          `📊 Sizning natijalaringiz profilingizda saqlanadi va TOP-3 reytingda ko'rinadi.`
        );
        break;

      case '/about':
        sendMessage(chatId,
          `ℹ️ <b>SESSIYA BOT Haqida</b>\n\n` +
          `🎓 <b>SESSIYA BOT</b> - Lotin tili va tibbiyot terminologiyasi fanidan tayyorlanish uchun zamonaviy platforma.\n\n` +
          `<b>Imkoniyatlar:</b>\n` +
          `✅ 3 ta test kategoriyasi\n` +
          `✅ Yuzlab savollar bazasi\n` +
          `✅ 30 soniyalik taymer\n` +
          `✅ Darhol javob ko'rish\n` +
          `✅ Rangli sertifikatlar\n` +
          `✅ Shaxsiy statistika\n` +
          `✅ TOP-3 reyting\n` +
          `✅ Test tarixi\n\n` +
          `🎨 <b>Dizayn:</b> Premium futuristik interfeys\n` +
          `🔒 <b>Xavfsizlik:</b> To'liq mahfiy va xavfsiz\n` +
          `📱 <b>Platforma:</b> Telegram Mini App\n\n` +
          `💡 <b>Maqsad:</b> Talabalarning imtihonga tayyorgarligini oshirish va bilimlarini sinash!`
        );
        break;

      case '/app':
        sendMessage(chatId,
          `📱 <b>Mini App ni Ochish</b>\n\n` +
          `Mini App ni ochish uchun:\n\n` +
          `1️⃣ Pastdagi <b>Menu tugmachasini</b> bosing\n` +
          `   (matn kiritish maydonining yonida)\n\n` +
          `yoki\n\n` +
          `2️⃣ Quyidagi havola orqali:\n` +
          `🔗 ${APP_URL}\n\n` +
          `⚡ Mini App ichida:\n` +
          `• Testlar\n` +
          `• Profil\n` +
          `• Reyting\n` +
          `• Sertifikatlar\n\n` +
          `Omad tilaymiz! 🍀`
        );
        break;

      case '/stats':
        sendMessage(chatId,
          `📊 <b>Statistikangiz</b>\n\n` +
          `Batafsil statistikani ko'rish uchun Mini App ni oching:\n\n` +
          `👉 Menu tugmachasini bosing\n` +
          `👉 Profil bo'limiga o'ting\n\n` +
          `Profilingizda:\n` +
          `• Jami testlar soni\n` +
          `• Eng yaxshi natija\n` +
          `• O'rtacha ball\n` +
          `• Barcha sertifikatlar\n` +
          `• Test tarixi\n` +
          `• TOP-3 dagi o'rningiz\n\n` +
          `📈 Muvaffaqiyat sizniki!`
        );
        break;

      default:
        // Noma'lum buyruq
        if (text.startsWith('/')) {
          sendMessage(chatId,
            `❓ <b>Noma'lum buyruq</b>\n\n` +
            `Mavjud buyruqlar:\n` +
            `/start - Boshlash\n` +
            `/help - Yordam\n` +
            `/about - Platforma haqida\n` +
            `/app - Mini App ni ochish\n` +
            `/stats - Statistika\n\n` +
            `📱 Yoki Menu tugmachasini bosing!`
          );
        } else {
          // Oddiy xabar
          sendMessage(chatId,
            `📱 <b>${firstName}</b>, salom!\n\n` +
            `Test topshirish uchun <b>Menu tugmachasini</b> bosing yoki /start buyrug'ini yuboring.\n\n` +
            `Yordam kerakmi? /help buyrug'ini yuboring.`
          );
        }
    }
  }
}

// Botni ishga tushirish
console.log('🤖 SESSIYA BOT ishga tushmoqda...');
console.log(`📱 Bot tokeni: ${BOT_TOKEN ? 'Mavjud ✅' : 'Topilmadi ❌'}`);
console.log(`🌐 App URL: ${APP_URL}`);
console.log('⏳ Xabarlarni kutmoqda...\n');

getUpdates();
