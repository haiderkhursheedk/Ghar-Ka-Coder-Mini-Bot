import { mainCharacter } from '../images';
import { getUserDataFromLocalStorage } from '../components/localData';

const Home = () => {
  const userData = getUserDataFromLocalStorage();
  const rewardTokens = userData.rewardTokens ? parseInt(userData.rewardTokens) : 0;
  const loginStreak = userData.loginStreak ? parseInt(userData.loginStreak) : 0;

  return (
    <div className="fixed top-0 left-0 w-full px-4 pt-8 z-10 flex flex-col items-center text-white">
      <div className="w-full cursor-pointer" onClick={() => window.location.href = 'https://gharkacoder.netlify.app'}>
        <div className="bg-[#1f1f1f] text-center py-2 rounded-xl">
          <p className="text-lg lato-semibold">Join squad</p>
        </div>
      </div>
      <div className="mt-12 text-3xl font-bold flex items-center">
         <span className="arcade-font ml-2 text-xl">{rewardTokens}</span>
        <span className="arcade-font ml-2 text-xl">{' $CODR'}</span>
      </div>
      <div className="text-base flex items-center mt-4 bg-[#1f1f1f] text-center py-2 rounded-xl p-4">
        <span className="ml-1 lato-semibold">{loginStreak + " daily streak 🔥"}</span>
      </div>
      <div className="flex-grow flex items-center justify-center">
        <div className="relative mt-20">
          <img src={mainCharacter} width={300} height={300} alt="main character" />   
        </div>
      </div>
    </div>
  );
};

export default Home;