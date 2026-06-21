type Task = {
  id: number
  title: string
  description?: string | null
  position: number
  columnId: number
}

interface TaskCardProps {
  task: Task
  onDelete: () => void
  onDragStart: () => void
}

export default function TaskCard({ task, onDelete, onDragStart }: TaskCardProps) {
  return (
    <div
      draggable
      onDragStart={onDragStart}
      className="bg-white border border-gray-200 rounded-lg p-3 cursor-grab active:cursor-grabbing group"
    >
      <div className="flex items-start justify-between gap-1">
        <p className="text-[13px] text-gray-900">{task.title}</p>
        <button
          onClick={onDelete}
          className="opacity-0 group-hover:opacity-100 text-gray-300 hover:text-red-400 transition flex-none mt-0.5"
          aria-label="Delete task"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </div>
      {task.description && (
        <p className="text-[11px] text-gray-400 mt-1 leading-relaxed">{task.description}</p>
      )}
    </div>
  )
}