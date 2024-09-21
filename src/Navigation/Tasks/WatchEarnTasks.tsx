// src/components/Tasks/WatchEarnTasks.tsx
import React from 'react';

const WatchEarnTasks: React.FC = () => {
  const tasks = [
    { title: 'Watch Introduction to Ghar Ka Coder', tokenReward: 65, videoUrl: '#' },
    { title: 'Watch Getting Started with Ghar Ka Coder', tokenReward: 65, videoUrl: '#' },
  ];

  return (
    <div className="task-list">
      {tasks.map((task, index) => (
        <div key={index} className="task-item bg-[#2c2f33] p-4 rounded-lg mb-4">
          <p className="text-lg">{task.title}</p>
          <p className="text-sm text-gray-400">Reward: {task.tokenReward} tokens</p>
          <button 
            className="mt-2 bg-green-500 text-white py-1 px-4 rounded"
            onClick={() => window.open(task.videoUrl, '_blank')}
          >
            Watch Now
          </button>
        </div>
      ))}
    </div>
  );
};

export default WatchEarnTasks;
