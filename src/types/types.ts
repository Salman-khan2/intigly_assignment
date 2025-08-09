export type TaskCategory = 'To Do' | 'In Progress' | 'Review' | 'Completed';

export interface Task {
  id: string;
  title: string;
  category: TaskCategory;
  startDate: string; // yyyy-MM-dd
  endDate: string;
}

export interface TaskFilters {
  categories: TaskCategory[];
  timeRange: 'all' | '1w' | '2w' | '3w';
  search: string;
}