export interface TelegramUser {
    id: number;
    first_name: string;
    last_name?: string;
    username?: string;
    photo_url?: string;
  }
  
  let localTelegramUser: TelegramUser | null = null;
  
  export const setLocalTelegramUser = (user: TelegramUser) => {
    localTelegramUser = user;
    localStorage.setItem('telegramUserId', user.id.toString());
    localStorage.setItem('telegramFirstName', user.first_name);
    localStorage.setItem('telegramLastName', user.last_name || '');
    localStorage.setItem('telegramUsername', user.username || '');
  };
  
  export const getLocalTelegramUser = () => {
    return localTelegramUser;
  };
  
  export const saveUserDataToLocalStorage = (data: { id: number; lastLogin: Date; rewardTokens: number; loginStreak: number }) => {
    localStorage.setItem('userId', data.id.toString());
    localStorage.setItem('lastLogin', data.lastLogin.toString());
    localStorage.setItem('rewardTokens', data.rewardTokens.toString());
    localStorage.setItem('loginStreak', data.loginStreak.toString());
  };
  
  export const getUserDataFromLocalStorage = () => {
    return {
      id: localStorage.getItem('userId'),
      lastLogin: localStorage.getItem('lastLogin'),
      rewardTokens: localStorage.getItem('rewardTokens'),
      loginStreak: localStorage.getItem('loginStreak'),
    };
  };
  