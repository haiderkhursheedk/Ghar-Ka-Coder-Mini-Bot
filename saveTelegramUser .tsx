import { useEffect } from 'react';
import { doc, setDoc } from "firebase/firestore";
import { db } from './firebase';

const saveTelegramUser = async (userInfo) => {
  try {
    await setDoc(doc(db, "telegram Bot", "users", userInfo.id), {
      name: userInfo.first_name,
      username: userInfo.username,
      telegramId: userInfo.id,
      email: userInfo.email || "", // optional if available
      phone: userInfo.phone || ""  // optional if available
    });
    console.log("User saved in Firestore");
  } catch (error) {
    console.error("Error saving user: ", error);
  }
};

const App = () => {
  useEffect(() => {
    // Assume we have Telegram user data here from the Web App API
    const telegramUser = {
      id: "user_id_from_telegram",
      first_name: "John",
      username: "john_doe",
      email: "john@example.com", // if provided
      phone: "1234567890"         // if provided
    };
    saveTelegramUser(telegramUser);
  }, []);
 
};

export default App;
