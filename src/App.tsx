import { useState } from 'react';
import './index.css';
import { mainCharacter } from './images';
import Mine from './icons/Mine';
import Friends from './icons/Friends';
import Coins from './icons/Coins';
import Home from './Navigation/Home';
import Task from './Navigation/Tasks';
import Referral from './Navigation/Referral';
import Profile from './Navigation/Profile';

const App = () => {
  const [activeTab, setActiveTab] = useState('home');
  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <Home />;
      case 'task':
        return <Task />;
      case 'referral':
        return <Referral />;
      case 'profile':
        return <Profile />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="bg-gradient-main min-h-screen px-4 flex flex-col items-center text-white font-medium relative">
      <div className="absolute inset-0 h-1/2 bg-gradient-overlay z-0"></div>
      <div className="absolute inset-0 flex items-center justify-center z-0">
        <div className="radial-gradient-overlay"></div>
      </div>

      <div className="w-full z-10 min-h-screen flex flex-col items-center text-white">
        {/* Header */}
       
        {/* Main Content */}
        <div className="flex-grow flex items-center justify-center mt-20 mb-20">
          <div className="relative mt-4">
            {/* Render content based on the active tab */}
            {renderContent()}
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="fixed bottom-0 left-0 w-full px-4 pb-4 z-50">
          <div className="flex justify-around bg-[#272a2f] py-2 rounded-xl items-center w-full max-w-xl mx-auto">
            <div className={`cursor-pointer text-center ${activeTab === 'home' ? 'text-white' : 'text-[#85827d]'}`} onClick={() => setActiveTab('home')}>
              <img src={mainCharacter} alt="Home" className="w-8 h-8 mx-auto" />
              <p className="text-sm mt-1">Home</p>
            </div>
            <div className={`cursor-pointer text-center ${activeTab === 'task' ? 'text-white' : 'text-[#85827d]'}`} onClick={() => setActiveTab('task')}>
              <Mine className="w-6 h-6 mx-auto" />
              <p className="text-sm mt-1">Task</p>
            </div>
            <div className={`cursor-pointer text-center ${activeTab === 'referral' ? 'text-white' : 'text-[#85827d]'}`} onClick={() => setActiveTab('referral')}>
              <Friends className="w-6 h-6 mx-auto" />
              <p className="text-sm mt-1">Referral</p>
            </div>
            <div className={`cursor-pointer text-center ${activeTab === 'profile' ? 'text-white' : 'text-[#85827d]'}`} onClick={() => setActiveTab('profile')}>
              <Coins className="w-6 h-6 mx-auto" />
              <p className="text-sm mt-1">Profile</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
