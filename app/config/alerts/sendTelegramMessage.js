const axios = require("axios");

const BOT_TOKEN = process.env.TELEGRAM;
const CHAT_ID = process.env.TELEGRAMID;

async function sendTelegramMessage(text) {
  try {
    const send = await axios.post(
      `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
      {
        chat_id: CHAT_ID,
        text: text,
        parse_mode: "HTML",
      },
    );
  } catch (err) {
    console.error("Telegram send error:", err.message);
  }
}

module.exports = sendTelegramMessage;
