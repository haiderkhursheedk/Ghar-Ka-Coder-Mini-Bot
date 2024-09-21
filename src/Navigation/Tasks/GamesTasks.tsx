// src/components/Tasks/GamesTasks.tsx
import React from 'react';

const GamesTasks: React.FC = () => {
  const tasks = [
    { title: 'Play Game 1 from Ghar Ka Coder Community', tokenReward: 65, gameUrl: '#' },
    { title: 'Play Game 2 from Ghar Ka Coder Community', tokenReward: 65, gameUrl: '#' },
  ];

  return (
    <div className="task-list">
      {tasks.map((task, index) => (
        <div key={index} className="task-item bg-[#2c2f33] p-4 rounded-lg mb-4">
          <p className="text-lg">{task.title}</p>
          <p className="text-sm text-gray-400">Reward: {task.tokenReward} tokens</p>
          <button 
            className="mt-2 bg-green-500 text-white py-1 px-4 rounded"
            onClick={() => window.open(task.gameUrl, '_blank')}
          >
            Play Now
          </button>
        </div>
      ))}
    </div>
  );
};

export default GamesTasks;
