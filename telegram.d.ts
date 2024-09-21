// src/telegram-web-app.d.ts
declare global {
  interface Window {
    Telegram: {
      WebApp: {
        init: () => void;
        initDataUnsafe: {
          user?: {
            first_name: string;
            last_name: string;
            username: string;
            id: number;
          };
        };
      };
    };
  }
}

export {};
