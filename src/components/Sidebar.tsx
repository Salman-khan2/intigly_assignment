import React from 'react';
import { TaskCategory, TaskFilters } from '../types/types';

const allCategories: TaskCategory[] = ['To Do', 'In Progress', 'Review', 'Completed'];

const Sidebar = ({ filters, setFilters }: {
  filters: TaskFilters;
  setFilters: React.Dispatch<React.SetStateAction<TaskFilters>>;
}) => {

  const toggleCategory = (category: TaskCategory) => {
    setFilters(prev => ({
      ...prev,
      categories: prev.categories.includes(category)
        ? prev.categories.filter(c => c !== category)
        : [...prev.categories, category],
    }));
  };

  const setTimeRange = (range: TaskFilters['timeRange']) => {
    setFilters(prev => ({ ...prev, timeRange: range }));
  };

  const setSearchQuery = (query: string) => {
    setFilters(prev => ({ ...prev, search: query }));
  };

  return (
    <div className="w-64 p-4 border-r space-y-6">
      {/* Search */}
      <div>
        <h3 className="font-bold mb-2">Search</h3>
        <input
          type="text"
          placeholder="Search tasks..."
          value={filters.search || ''}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full border rounded px-2 py-1"
        />
      </div>

      {/* Categories */}
      <div>
        <h3 className="font-bold mb-2">Categories</h3>
        {allCategories.map(cat => (
          <label key={cat} className="block">
            <input
              type="checkbox"
              checked={filters.categories.includes(cat)}
              onChange={() => toggleCategory(cat)}
              className="mr-2"
            />
            {cat}
          </label>
        ))}
      </div>

      {/* Time Range */}
      <div>
        <h3 className="font-bold mb-2">Time Range</h3>
        {['all', '1w', '2w', '3w'].map(range => (
          <label key={range} className="block">
            <input
              type="radio"
              name="timeRange"
              value={range}
              checked={filters.timeRange === range}
              onChange={() => setTimeRange(range as TaskFilters['timeRange'])}
              className="mr-2"
            />
            {range === 'all' ? 'All tasks' : `Within ${range}`}
          </label>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
