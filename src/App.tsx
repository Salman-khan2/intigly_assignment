import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Calendar from './components/Calendar';
import { Task, TaskCategory, TaskFilters } from './types/types';

const App = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filters, setFilters] = useState<TaskFilters>({
    categories: [],
    timeRange: 'all',
    search: '',
  });

  return (
    <div className="flex h-screen">
      <Sidebar filters={filters} setFilters={setFilters} />
      <Calendar tasks={tasks} setTasks={setTasks} filters={filters} />
    </div>
  );
};

export default App;