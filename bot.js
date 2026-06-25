import { Telegraf } from "telegraf"

const bot = new Telegraf(process.env.BOT_TOKEN)

bot.start((ctx) => {
  ctx.reply(
`🚗 Мониторинг АЗС

📍 формат:
город / АЗС / топливо / цена / время

пример:
Чебоксары / Лукойл / 95 / 58.90 / 14:35`
  )
})

bot.on("text", (ctx) => {
  const text = ctx.message.text

  if (!text.includes("/")) {
    return ctx.reply("⚠️ Неверный формат")
  }

  const parts = text.split("/").map(p => p.trim())

  if (parts.length < 5) {
    return ctx.reply("❌ Нужно: город / АЗС / топливо / цена / время")
  }

  const time = parts[4]

  if (!time) {
    return ctx.reply("❌ Без времени сообщение не принимается")
  }

  ctx.reply("✅ Принято")
})

bot.launch()

console.log("bot started")
