import { useState } from 'react';

import UserHeader from '../../components/UserHeader';
import TaskFilters from '../../components/TaskFilters';
import TaskItem from '../../components/TaskItem';

import { useTasks } from '../../hooks/useTasks';
import { filterTasks } from '../../utils/filterTasks';

export default function StudentWork() {
  const [filter, setFilter] = useState('all');
  const { tasks, loading } = useTasks();

  const visibleTasks = filterTasks(tasks, filter);

  if (loading) {
    return <p>Loading tasks...</p>;
  }

  return (
    <div>
      <UserHeader name="Student" />

      <TaskFilters filter={filter} setFilter={setFilter} />

      <ul>
        {visibleTasks.map((task) => (
          <TaskItem key={task.id} task={task} />
        ))}
      </ul>
    </div>
  );
}
