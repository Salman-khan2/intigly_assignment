import React from 'react';
import { Task } from '../types/types';

interface TaskBarProps {
  task: Task;
  draggable?: boolean;
  onDragStart?: () => void;
  className?: string;
}

const TaskBar: React.FC<TaskBarProps> = ({ task, draggable = false, onDragStart, className = '' }) => {
  const colorMap: Record<Task['category'], string> = {
    'To Do': 'bg-blue-400',
    'In Progress': 'bg-yellow-400',
    'Review': 'bg-purple-400',
    'Completed': 'bg-green-400',
  };

  // console.log("taskkkkkkk", task);
  return (
    <div
      className={`${colorMap[task.category]} text-xs text-white rounded px-1 py-0.5 mb-1 cursor-pointer ${className}`}
      title={`${task.title} (${task.category})`}
      draggable={draggable}
      onDragStart={onDragStart}
    >
      {task.title}
    </div>
  );
};

export default TaskBar;
