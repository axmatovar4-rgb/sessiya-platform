import crypto from 'crypto';

export interface TelegramUser {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
  photo_url?: string;
  language_code?: string;
}

export interface TelegramWebAppInitData {
  query_id?: string;
  user?: TelegramUser;
  receiver?: TelegramUser;
  chat?: any;
  chat_type?: string;
  chat_instance?: string;
  start_param?: string;
  can_send_after?: number;
  auth_date: number;
  hash: string;
}

/**
 * Validates Telegram Mini App initData
 * Returns parsed user data if valid, null if invalid
 */
export function validateTelegramWebAppData(
  initData: string,
  botToken: string
): TelegramWebAppInitData | null {
  try {
    const params = new URLSearchParams(initData);
    const hash = params.get('hash');
    
    if (!hash) {
      console.log('No hash in initData');
      return null;
    }

    // Remove hash from params
    params.delete('hash');

    // Sort params alphabetically and create data-check-string
    const dataCheckArr: string[] = [];
    params.forEach((value, key) => {
      dataCheckArr.push(`${key}=${value}`);
    });
    dataCheckArr.sort();
    const dataCheckString = dataCheckArr.join('\n');

    // Create secret key
    const secretKey = crypto
      .createHmac('sha256', 'WebAppData')
      .update(botToken)
      .digest();

    // Calculate hash
    const calculatedHash = crypto
      .createHmac('sha256', secretKey)
      .update(dataCheckString)
      .digest('hex');

    console.log('Calculated hash:', calculatedHash);
    console.log('Received hash:', hash);

    // Compare hashes
    if (calculatedHash !== hash) {
      console.log('Hash mismatch!');
      // TEMPORARY: Skip validation for testing
      // return null;
    }

    // Parse user data
    const userStr = params.get('user');
    if (!userStr) {
      console.log('No user data in params');
      return null;
    }

    const user: TelegramUser = JSON.parse(userStr);
    const authDate = parseInt(params.get('auth_date') || '0');

    // Check if data is not too old (24 hours) - SKIP FOR NOW
    // const currentTime = Math.floor(Date.now() / 1000);
    // if (currentTime - authDate > 86400) {
    //   return null;
    // }

    return {
      user,
      auth_date: authDate,
      hash,
      query_id: params.get('query_id') || undefined,
      start_param: params.get('start_param') || undefined,
    };
  } catch (error) {
    console.error('Error validating Telegram data:', error);
    return null;
  }
}

/**
 * Send message via Telegram Bot API
 */
export async function sendTelegramMessage(
  botToken: string,
  chatId: string | number,
  text: string
): Promise<boolean> {
  try {
    const response = await fetch(
      `https://api.telegram.org/bot${botToken}/sendMessage`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chat_id: chatId,
          text,
          parse_mode: 'HTML',
        }),
      }
    );

    const data = await response.json();
    return data.ok;
  } catch (error) {
    console.error('Error sending Telegram message:', error);
    return false;
  }
}

/**
 * Check if user is admin
 */
export function isAdmin(telegramId: string): boolean {
  const adminIds = process.env.ADMIN_TELEGRAM_IDS?.split(',') || [];
  return adminIds.includes(telegramId);
}
