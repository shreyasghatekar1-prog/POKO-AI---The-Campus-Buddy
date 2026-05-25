import TaskRow from './TaskRow';

export default function TaskList({ tasks, onToggle }) {
  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <TaskRow key={task.id} task={task} onToggle={onToggle} />
      ))}
      <button
        type="button"
        className="w-full py-3 text-sm text-[#a855f7] hover:text-[#c084fc] font-medium transition-colors"
      >
        + Add New Task
      </button>
    </div>
  );
}
