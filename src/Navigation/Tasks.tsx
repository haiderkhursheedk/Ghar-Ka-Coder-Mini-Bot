import React from 'react';
import StandardTasks from './Tasks/StandardTask';
import WatchEarnTasks from './Tasks/WatchEarnTasks';
import GamesTasks from './Tasks/GamesTasks';

const Tasks: React.FC = () => {
  return (
    <div className="w-full h-screen text-white">
      
      {/* Fixed Task Header */}
      <h1 className="fixed top-0 left-0 w-full text-2xl font-bold text-center lato-bold mt-8 bg-black z-10">
        Tasks
      </h1>

      {/* Scrollable Task Content */}
      <div className="pt-4 mb-6 overflow-y-auto h-full">
        {/* Standard Tasks */}
        <section className="task-category my-6 px-4">
          <h2 className="text-xl font-semibold mb-2">Standard Tasks</h2>
          <StandardTasks />
        </section>

        {/* Watch and Earn Tasks */}
        <section className="task-category my-6 px-4">
          <h2 className="text-xl font-semibold mb-2">Watch and Earn Tasks</h2>
          <WatchEarnTasks />
        </section>

        {/* Other Games Tasks */}
        <section className="task-category my-6 px-4">
          <h2 className="text-xl font-semibold mb-2">Other Games Tasks</h2>
          <GamesTasks />
        </section>
      </div>
    </div>
  );
};

export default Tasks;
