import React, { useState } from 'react';
import { Task, TaskFilters, TaskCategory } from '../types/types';
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  format,
  isSameMonth,
  isToday,
} from 'date-fns';
import TaskBar from './TaskBar';
import TaskModal from './TaskModal';
import { nanoid } from 'nanoid';


interface CalendarProps {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  filters: TaskFilters;
}

const Calendar: React.FC<CalendarProps> = ({ tasks, setTasks, filters }) => {
  const today = new Date();
  const monthStart = startOfMonth(today);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);

  const [dragStart, setDragStart] = useState<string | null>(null);
  const [dragEnd, setDragEnd] = useState<string | null>(null);
  const [selectedDates, setSelectedDates] = useState<string[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [draggingTask, setDraggingTask] = useState<Task | null>(null);

  // date range slection to add task
  const handleMouseDown = (date: string) => {
    if (!draggingTask) {
      setDragStart(date);
      setDragEnd(date);
      setSelectedDates([date]);
    }
  };

  const handleMouseEnter = (date: string) => {
    if (dragStart) {
      setDragEnd(date);
      const start = new Date(dragStart);
      const end = new Date(date);
      const range: string[] = [];
      let temp = start < end ? start : end;
      const final = start < end ? end : start;
      while (temp <= final) {
        range.push(format(temp, 'yyyy-MM-dd'));
        temp = addDays(temp, 1);
      }
      setSelectedDates(range);
    }
  };

  const handleMouseUp = () => {
    if (dragStart && dragEnd && !draggingTask) {
      setShowModal(true);
    }
    setDragStart(null);
    setDragEnd(null);
  };

  // create task
  const createTask = (title: string, category: TaskCategory) => {
    const sortedDates = [...selectedDates].sort();
    const newTask: Task = {
      id: nanoid(),
      title,
      category,
      startDate: sortedDates[0],
      endDate: sortedDates[sortedDates.length - 1],
    };
    setTasks((prev) => [...prev, newTask]);
    setShowModal(false);
    setSelectedDates([]);
  };

  // drag and drop logic
  const handleTaskDragStart = (task: Task) => {
    // console.log("my task",task)
    setDraggingTask(task);
  };

  const handleDateDrop = (date: string) => {
    if (draggingTask) {
      const start = new Date(draggingTask.startDate);
      const end = new Date(draggingTask.endDate);
      const duration = Math.ceil(
        (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)
      );

      const newStartDate = new Date(date);
      const newEndDate = addDays(newStartDate, duration);

      setTasks((prev) =>
        prev.map((t) =>
          t.id === draggingTask.id
            ? {
              ...t,
              startDate: format(newStartDate, 'yyyy-MM-dd'),
              endDate: format(newEndDate, 'yyyy-MM-dd'),
            }
            : t
        )
      );
      setDraggingTask(null);
    }
  };

  // filter logic 

  const filteredTasks = tasks.filter((task) => {
    // Search filter (case-insensitive)
    if (filters.search && !task.title.toLowerCase().includes(filters.search.toLowerCase())) {
      return false;
    }

    // Category filter
    if (
      filters.categories.length > 0 &&
      !filters.categories.includes(task.category)
    ) {
      return false;
    }

    // Time range filter (Past X weeks)
    if (filters.timeRange !== 'all') {
      const today = new Date();
      const start = new Date(task.startDate);
      const end = new Date(task.endDate);

      let rangeDays = 0;
      if (filters.timeRange === '1w') rangeDays = 7;
      else if (filters.timeRange === '2w') rangeDays = 14;
      else if (filters.timeRange === '3w') rangeDays = 21;

      // Calculate "Past X days" start date
      const rangeStart = new Date(today);
      rangeStart.setDate(today.getDate() - rangeDays);
      if (end < rangeStart || start > today) {
        return false;
      }
    }

    return true;
  });


  // console.log("tis is my filtered task--",filteredTasks);



  const rows = [];
  let day = startDate;

  while (day <= endDate) {
    const weekStart = day;
    const weekDays: string[] = [];

    for (let i = 0; i < 7; i++) {
      weekDays.push(format(day, 'yyyy-MM-dd'));
      day = addDays(day, 1);
    }

    rows.push(
      <div className="grid grid-cols-7 relative" key={weekStart.toString()}>
        {weekDays.map((dateStr) => {
          const isSelected = selectedDates.includes(dateStr);

          return (
            <div
              key={dateStr}
              className={`border h-32 relative p-1 select-none transition-colors 
                ${!isSameMonth(new Date(dateStr), monthStart) ? 'bg-gray-100' : ''}
                ${isToday(new Date(dateStr)) ? 'bg-blue-50' : ''}
                ${isSelected ? 'bg-blue-200' : ''}
              `}
              onMouseDown={() => handleMouseDown(dateStr)}
              onMouseEnter={() => handleMouseEnter(dateStr)}
              onMouseUp={handleMouseUp}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => handleDateDrop(dateStr)}
            >
              <div className="text-xs text-gray-700">
                {format(new Date(dateStr), 'd')}
              </div>
            </div>
          );
        })}


        <div className="absolute top-8 left-0 right-0 grid grid-cols-7 gap-0 px-1">
          {filteredTasks.map((task) => {
            const taskStart = new Date(task.startDate);
            const taskEnd = new Date(task.endDate);


            if (taskEnd < weekStart || taskStart > addDays(weekStart, 6))
              return null;


            let startIndex =
              taskStart < weekStart ? 0 : taskStart.getDay();
            let span = Math.min(
              7 - startIndex,
              Math.ceil(
                (taskEnd.getTime() -
                  (taskStart < weekStart ? weekStart : taskStart).getTime()) /
                (1000 * 60 * 60 * 24)
              ) + 1
            );

            return (
              <div
                key={`${task.id}-${weekStart}`}
                style={{ gridColumn: `${startIndex + 1} / span ${span}` }}
              >
                <TaskBar
                  task={task}
                  draggable
                  onDragStart={() => handleTaskDragStart(task)}
                  className="w-full"
                />
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-auto p-4 select-none">
      <div className="grid grid-cols-7 mb-2 text-sm font-bold text-center">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
          <div key={d}>{d}</div>
        ))}
      </div>
      {rows}
      {showModal && (
        <TaskModal onClose={() => setShowModal(false)} onSave={createTask} />
      )}
    </div>
  );
};

export default Calendar;
