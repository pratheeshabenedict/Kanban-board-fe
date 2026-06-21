type Board = {
  id: number
  name: string
  description?: string | null
  userId: number
}

interface BoardCardProps {
  board: Board
  onClick: () => void
  onDelete: (e: React.MouseEvent) => void
}

export default function BoardCard({ board, onClick, onDelete }: BoardCardProps) {
  return (
    <div
      onClick={onClick}
      className="bg-white border border-gray-200 rounded-xl p-4 cursor-pointer hover:border-blue-300 hover:shadow-sm transition group"
    >
      <div className="flex items-start justify-between mb-1.5">
        <p className="text-[14px] font-medium text-gray-900">{board.name}</p>
        <button
          onClick={onDelete}
          className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500 transition"
          aria-label="Delete board"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/>
          </svg>
        </button>
      </div>
      {board.description && (
        <p className="text-[12px] text-gray-500 leading-relaxed">{board.description}</p>
      )}
    </div>
  )
}