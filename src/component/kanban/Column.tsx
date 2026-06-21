import TaskCard from './TaskCard'

type Task = {
  id: number
  title: string
  description?: string | null
  position: number
  columnId: number
}

interface ColumnProps {
  id: number
  name: string
  tasks: Task[]
  onDelete: () => void
  onAddTask: () => void
  onDeleteTask: (taskId: number) => void
  onDragStart: (task: Task) => void
  onDrop: (position: number) => void
}

export default function Column({
  id,
  name,
  tasks,
  onDelete,
  onAddTask,
  onDeleteTask,
  onDragStart,
  onDrop,
}: ColumnProps) {
  return (
    <div
      className="flex-none w-[220px] bg-gray-100 border border-gray-200 rounded-xl p-3 flex flex-col gap-2"
      onDragOver={(e) => e.preventDefault()}
      onDrop={() => onDrop(tasks.length)}
    >
      <div className="flex items-center justify-between mb-1">
        <span className="text-[13px] font-medium text-gray-800">{name}</span>
        <div className="flex items-center gap-1.5">
          <span className="text-[11px] text-gray-400 bg-white border border-gray-200 rounded-full px-2 py-0.5">
            {tasks.length}
          </span>
          <button
            onClick={onDelete}
            className="text-gray-300 hover:text-red-400 transition"
            aria-label="Delete column"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
      </div>

      {tasks.map((task, index) => (
        <div
          key={task.id}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => { e.stopPropagation(); onDrop(index) }}
        >
          <TaskCard
            task={task}
            onDelete={() => onDeleteTask(task.id)}
            onDragStart={() => onDragStart(task)}
          />
        </div>
      ))}

      <button
        onClick={onAddTask}
        className="flex items-center gap-1.5 px-1 py-1.5 text-[12px] text-gray-400 hover:text-gray-600 transition rounded-lg"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
        </svg>
        Add task
      </button>
    </div>
  )
}