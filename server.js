
const express = require("express");
const multer = require("multer");
const TelegramBot = require("node-telegram-bot-api");
const path = require("path");

const app = express();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 8 * 1024 * 1024 }
});

const token = process.env.TELEGRAM_BOT_TOKEN;
const chatId = process.env.TELEGRAM_CHAT_ID || "5581037501";

if (!token) {
  throw new Error("Telegram bot token is missing");
}

const bot = new TelegramBot(token, { polling: false });

app.use(express.static(__dirname));

app.post("/send-photo", upload.single("photo"), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "ছবি পাওয়া যায়নি" });
  }

  try {
    await bot.sendPhoto(
      chatId,
      req.file.buffer,
      { caption: "ব্যবহারকারীর সম্মতিতে পাঠানো ছবি" },
      { filename: "photo.jpg", contentType: req.file.mimetype }
    );

    res.json({ ok: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "ছবি পাঠানো যায়নি" });
  }
});

app.listen(process.env.PORT || 3000);
