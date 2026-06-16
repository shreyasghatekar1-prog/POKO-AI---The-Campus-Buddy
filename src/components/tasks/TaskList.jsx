import TaskRow from './TaskRow';

export default function TaskList({ tasks, onToggle, onDelete }) {
  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <TaskRow key={task.id} task={task} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </div>
  );
}
