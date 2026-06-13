/**
 * Telegram integration placeholder.
 * Wire up real bot messaging when TELEGRAM_BOT_TOKEN is configured.
 */

export interface TelegramSendResult {
  ok: boolean;
  messageId?: number;
  placeholder: boolean;
}

export async function sendQuoteToTelegram(
  text: string,
  author: string
): Promise<TelegramSendResult> {
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!botToken || !chatId) {
    return { ok: true, placeholder: true };
  }

  const message = `"${text}"\n\n— ${author}\n\n✨ via Spark`;

  const response = await fetch(
    `https://api.telegram.org/bot${botToken}/sendMessage`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        parse_mode: "HTML",
      }),
    }
  );

  if (!response.ok) {
    throw new Error("Failed to send message to Telegram");
  }

  const data = await response.json();
  return {
    ok: data.ok,
    messageId: data.result?.message_id,
    placeholder: false,
  };
}

export function isTelegramConfigured(): boolean {
  return Boolean(
    process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID
  );
}
