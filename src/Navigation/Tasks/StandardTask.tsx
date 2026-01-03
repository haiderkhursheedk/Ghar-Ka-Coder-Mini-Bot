import React from 'react';

interface TaskProps {
  // onTaskComplete: (tokens: number) => void;
}

const StandardTasks: React.FC<TaskProps> = ({  }) => {
  const tasks = [
    { title: 'Join the Ghar Ka Coder Community', tokenReward: 65 },
    { title: 'Follow Ghar Ka Coder on Twitter', tokenReward: 65 },
    { title: 'Follow Ghar Ka Coder on Instagram', tokenReward: 65 },
  ];

  // const handleComplete = (tokens: number) => {
  //   // onTaskComplete(tokens);
  //   alert('Task Completed!');
  // };

  return (
    <div className="task-list">
      {tasks.map((task, index) => (
        <div key={index} className="task-item bg-[#2c2f33] p-4 rounded-lg mb-4">
          <p className="text-lg">{task.title}</p>
          <p className="text-sm text-gray-400">Reward: {task.tokenReward} tokens</p>
          <button
            className="mt-2 bg-green-500 text-white py-1 px-4 rounded"
            // onClick={() => handleComplete(task.tokenReward)}
          >
            Complete Task
          </button>
        </div>
      ))}
    </div>
  );
};

export default StandardTasks;