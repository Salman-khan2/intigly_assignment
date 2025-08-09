import React, { useState } from 'react';
import { TaskCategory } from '../types/types';

const TaskModal = ({ onClose, onSave }: {
  onClose: () => void;
  onSave: (title: string, category: TaskCategory) => void;
}) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<TaskCategory>('To Do');

  // console.log("title--",title);
  // console.log("title--",category);
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded shadow-md w-80">
        <h2 className="text-lg font-bold mb-4">Create Task</h2>
        <input
          className="w-full border p-2 mb-4"
          placeholder="Task title"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
        <select
          className="w-full border p-2 mb-4"
          value={category}
          onChange={e => setCategory(e.target.value as TaskCategory)}
        >
          <option>To Do</option>
          <option>In Progress</option>
          <option>Review</option>
          <option>Completed</option>
        </select>
        <div className="flex justify-end space-x-2">
          <button className="px-4 py-2 bg-gray-300 rounded" onClick={onClose}>Cancel</button>
          <button
            className="px-4 py-2 bg-blue-600 text-white rounded"
            onClick={() => onSave(title, category)}
            disabled={!title.trim()}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskModal;