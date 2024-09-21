import React from 'react';
import StandardTasks from './Tasks/StandardTask';
import WatchEarnTasks from './Tasks/WatchEarnTasks';
import GamesTasks from './Tasks/GamesTasks';

const Tasks: React.FC = () => {
  return (
    <div className="w-full px-4 z-10 items-center text-white">

      {/* Tasks Header */}
      <h1 className="text-2xl font-bold text-center my-0 pt-0">Tasks</h1>

      {/* Standard Tasks */}
      <section className="task-category my-6">
        <h2 className="text-xl font-semibold mb-2">Standard Tasks</h2>
        <StandardTasks />
      </section>

      {/* Watch and Earn Tasks */}
      <section className="task-category my-6">
        <h2 className="text-xl font-semibold mb-2">Watch and Earn Tasks</h2>
        <WatchEarnTasks />
      </section>

      {/* Other Games Tasks */}
      <section className="task-category my-6">
        <h2 className="text-xl font-semibold mb-2">Other Games Tasks</h2>
        <GamesTasks />
      </section>
    </div>
  );
};

export default Tasks;
