'use client'

import { useEffect, useState, useCallback, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { getColumns, createColumn, deleteColumn } from '@/dataFetching/columnHandler'
import { getTasks, createTask, moveTask, deleteTask, reorderTask } from '@/dataFetching/taskHandler'
import Column from '@/component/kanban/Column'
import AddColumnModal from '@/component/kanban/AddColumnModal'
import AddTaskModal from '@/component/kanban/AddTaskModal'

type Column_t = { id: number; name: string; position: number; boardId: number }
type Task = { id: number; title: string; description?: string | null; position: number; columnId: number }

export default function BoardDetailClient({ boardId }: { boardId: number }) {
  const router = useRouter()
  const [columns, setColumns] = useState<Column_t[]>([])
  const [tasks, setTasks] = useState<Record<number, Task[]>>({})
  const [isLoading, startLoadTransition] = useTransition()
  const [draggedTask, setDraggedTask] = useState<Task | null>(null)

  const [showColModal, setShowColModal] = useState(false)
  const [showTaskModal, setShowTaskModal] = useState(false)
  const [activeColumnId, setActiveColumnId] = useState<number | null>(null)

  const fetchAll = useCallback(() => {
    startLoadTransition(async () => {
      const colRes = await getColumns(boardId)
      const cols = (colRes.result ?? []).filter((c): c is Column_t => c.id !== undefined)
      setColumns(cols)
      const taskMap: Record<number, Task[]> = {}
      await Promise.all(
        cols.map(async (col) => {
          const taskRes = await getTasks(col.id)
          taskMap[col.id] = (taskRes.result ?? [])
            .filter((t): t is Task => t.id !== undefined)
            .toSorted((a, b) => a.position - b.position)
        })
      )
      setTasks(taskMap)
    })
  }, [boardId])

  useEffect(() => { fetchAll() }, [fetchAll])

  async function handleAddColumn(name: string) {
    startLoadTransition(async () => {
      await createColumn(name, boardId, columns.length)
      setShowColModal(false)
      fetchAll()
    })
  }

  function handleDeleteColumn(id: number) {
    startLoadTransition(async () => {
      await deleteColumn(id)
      fetchAll()
    })
  }

  async function handleAddTask(title: string, description?: string) {
    if (!activeColumnId) return
    const colTasks = tasks[activeColumnId] ?? []
    startLoadTransition(async () => {
      await createTask(title, activeColumnId, colTasks.length, description)
      setShowTaskModal(false)
      setActiveColumnId(null)
      fetchAll()
    })
  }

  function handleDeleteTask(taskId: number) {
    startLoadTransition(async () => {
      await deleteTask(taskId)
      fetchAll()
    })
  }

  function handleDrop(targetColumnId: number, targetPosition: number) {
    if (!draggedTask) return

    startLoadTransition(async () => {
      if (draggedTask.columnId !== targetColumnId) {
        await moveTask(draggedTask.id, targetColumnId)
      } else if (draggedTask.position !== targetPosition) {
        await reorderTask(draggedTask.id, targetPosition)
      }
      fetchAll()
    })

    setDraggedTask(null)
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">

      <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            onClick={() => router.push('/todo')}
            className="flex items-center gap-1.5 text-[13px] text-gray-500 hover:text-gray-800 transition"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" />
            </svg>
            Boards
          </button>
          <span className="text-gray-300 text-sm">/</span>
          <span className="text-[15px] font-medium text-gray-900">Board #{boardId}</span>
        </div>
        <button
          onClick={() => setShowColModal(true)}
          className="flex items-center gap-1.5 px-3.5 py-2 border border-gray-300 text-gray-700 text-[13px] font-medium rounded-lg hover:bg-gray-50 transition"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Add column
        </button>
      </div>

      <div className="flex-1 flex gap-3.5 p-5 overflow-x-auto">
        {isLoading ? (
          <div className="text-[13px] text-gray-400 self-start mt-2">Loading...</div>
        ) : (
          <>
            {columns
              .sort((a, b) => a.position - b.position)
              .map((col) => (
                <Column
                  key={col.id}
                  id={col.id}
                  name={col.name}
                  tasks={tasks[col.id] ?? []}
                  onDelete={() => handleDeleteColumn(col.id)}
                  onAddTask={() => { setActiveColumnId(col.id); setShowTaskModal(true) }}
                  onDeleteTask={handleDeleteTask}
                  onDragStart={setDraggedTask}
                  onDrop={(position) => handleDrop(col.id, position)}
                />
              ))}

            {/* Add column placeholder */}
            <button
              onClick={() => setShowColModal(true)}
              className="flex-none w-[180px] border border-dashed border-gray-300 rounded-xl flex items-center justify-center gap-1.5 text-[13px] text-gray-400 hover:text-gray-600 hover:border-gray-400 transition min-h-[80px] self-start"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Add column
            </button>
          </>
        )}
      </div>

      {showColModal && (
        <AddColumnModal
          onClose={() => setShowColModal(false)}
          onConfirm={handleAddColumn}
        />
      )}

      {showTaskModal && (
        <AddTaskModal
          onClose={() => { setShowTaskModal(false); setActiveColumnId(null) }}
          onConfirm={handleAddTask}
        />
      )}
    </div>
  )
}