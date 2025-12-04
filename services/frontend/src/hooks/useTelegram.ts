import { useEffect, useState } from 'react';
import WebApp from '@twa-dev/sdk';
import type { TelegramUser } from '../types/telegram';

interface UseTelegramReturn {
  user: TelegramUser | null;
  webApp: typeof WebApp | null;
  isReady: boolean;
}

export const useTelegram = (): UseTelegramReturn => {
  const [user, setUser] = useState<TelegramUser | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (WebApp) {
      WebApp.ready();
      WebApp.expand();

      const tgUser = WebApp.initDataUnsafe?.user;
      if (tgUser) {
        setUser({
          id: tgUser.id,
          first_name: tgUser.first_name,
          last_name: tgUser.last_name,
          username: tgUser.username,
          language_code: tgUser.language_code,
          is_premium: tgUser.is_premium,
          photo_url: tgUser.photo_url,
        });
      }

      setIsReady(true);
    }
  }, []);

  return {
    user,
    webApp: WebApp,
    isReady,
  };
};
