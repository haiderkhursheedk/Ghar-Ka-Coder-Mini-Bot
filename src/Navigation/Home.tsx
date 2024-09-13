import React, { useState } from "react";
import Arrow from '../icons/Arrow';
import { coin, trophy, binanceLogo, hamsterCoin, mainCharacter } from '../images';
import Mine from '../icons/Mine';
import Friends from '../icons/Friends';
import Coins from '../icons/Coins';

const Home = () => {
  const [points, setPoints] = useState(0);
    return (
      <div className="fixed top-0 left-0 w-full px-4 pt-8 z-10 flex flex-col items-center text-white">
      <div className="w-full cursor-pointer">
        <div className="bg-[#1f1f1f] text-center py-2 rounded-xl">
          <p className="text-lg">Join squad <Arrow size={18} className="ml-0 mb-1 inline-block" /></p>
        </div>
      </div>
      <div className="mt-12 text-5xl font-bold flex items-center">
        <img src={coin} width={44} height={44} />
        <span className="ml-2">{points.toLocaleString()}</span>
      </div>
      <div className="text-base mt-2 flex items-center">
        <img src={trophy} width={24} height={24} />
        <span className="ml-1">Gold <Arrow size={18} className="ml-0 mb-1 inline-block" /></span>
      </div>
      <div className="flex-grow flex items-center justify-center mt-2">
          <div className="relative mt-4">
            <img src={mainCharacter} width={256} height={256} alt="main character" />   
          </div>
      </div>
    </div>

    );
  };
  
  export default Home;
  