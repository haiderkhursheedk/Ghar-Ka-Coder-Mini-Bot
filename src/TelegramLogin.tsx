import { useEffect, useState } from 'react';
import { getFirestore, doc, setDoc, getDoc } from 'firebase/firestore';
import { initializeApp } from 'firebase/app';
import { useWebApp } from '@vkruglikov/react-telegram-web-app';
import { toast } from 'react-toastify';
import { setLocalTelegramUser, saveUserDataToLocalStorage, TelegramUser } from './components/localData';
import Splash from './Splash';

const firebaseConfig = {
  apiKey: "AIzaSyAKYzLxsMYRsmvgXUW0_ZSDztJ2TBM9utM",
  authDomain: "ghar-ka-coder.firebaseapp.com",
  databaseURL: "https://ghar-ka-coder-default-rtdb.firebaseio.com",
  projectId: "ghar-ka-coder",
  storageBucket: "ghar-ka-coder.appspot.com",
  messagingSenderId: "506488785058",
  appId: "1:506488785058:web:486d3d3e63d74721426ffb",
  measurementId: "G-H2KSGJ3NSZ"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const TelegramLogin = () => {
  const [, setUser] = useState<TelegramUser | null>(null);
  const [, setMessage] = useState<string>('');
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const { initDataUnsafe } = useWebApp();

  useEffect(() => {
    const telegramUser = initDataUnsafe?.user;
    console.log("Telegram User Data:", telegramUser);
    if (telegramUser) {
      setUser(telegramUser);
      handleDailyLogin(telegramUser); // Handle daily rewards
    }
  }, [initDataUnsafe]);

  const handleDailyLogin = async (telegramUser: TelegramUser) => {
    try {
      const userRef = doc(db, 'Telegram', "telegram_data", 'Users', telegramUser.id.toString());
      const userSnapshot = await getDoc(userRef);
      const today = new Date();
      const userData = {
        id: telegramUser.id,
        first_name: telegramUser.first_name,
        last_name: telegramUser.last_name,
        username: telegramUser.username,
        lastLogin: today,
        loginStreak: 1,
        rewardTokens: 20, // Base reward for new users
      };

      if (!userSnapshot.exists()) {
        // First login, save user to Firestore
        await setDoc(userRef, userData);
        toast.success('First-time user, rewards granted!');
        setLocalTelegramUser(telegramUser);
        setMessage('User saved to Firestore');
      } else {
        const existingData = userSnapshot.data();
        const lastLogin = new Date(existingData.lastLogin.seconds * 1000); // Convert Firestore Timestamp to Date
        const isSameDay = today.toDateString() === lastLogin.toDateString();
        const oneDayAgo = new Date(today);
        oneDayAgo.setDate(oneDayAgo.getDate() - 1);

        let updatedLoginStreak = existingData.loginStreak || 1;
        let newRewardTokens = existingData.rewardTokens || 20;

        if (!isSameDay) {
          if (lastLogin.toDateString() === oneDayAgo.toDateString()) {
            // If the login is the day after the previous one, increment streak and reward
            updatedLoginStreak += 1;
            newRewardTokens += newRewardTokens * 0.007; // Increase reward by 0.70%
            toast.success(`Daily login! You earned ${newRewardTokens.toFixed(2)} tokens.`);
          } else {
            // Streak is broken, reset to Day 1
            updatedLoginStreak = 1;
            newRewardTokens = 20; // Reset tokens
            toast.warning('Streak reset! Starting from Day 1.');
          }
        } else {
          toast.info('Already logged in today. No additional rewards.');
        }

        // Update user data in Firestore
        await setDoc(userRef, {
          ...existingData,
          lastLogin: today,
          loginStreak: updatedLoginStreak,
          rewardTokens: newRewardTokens,
        }, { merge: true });

        // Save user to local storage
        saveUserDataToLocalStorage({
          id: telegramUser.id,
          lastLogin: today,
          rewardTokens: newRewardTokens,
          loginStreak: updatedLoginStreak,
        });

        setLocalTelegramUser(telegramUser);
        setMessage('User already exists, daily rewards updated');
      }

      setIsAuthenticated(true);
    } catch (error) {
      setMessage('Error handling daily login: ' + error);
      toast.error('Error saving user to Firestore: ' + error);
      console.error('Error saving user to Firestore', error);
    }
  };

  if (isAuthenticated) {
    return <Splash />;
  }

  return (
    <div className="App">
    </div>
  );
};

export default TelegramLogin;