'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { getBoards, createBoard, deleteBoard } from '@/dataFetching/boardHandler'
import BoardCard from '@/component/kanban/BoardCard'
import { useTransition } from 'react'
import FormModal from '@/component/ui/FormModal'
import FormField from '@/component/ui/FormField'

type Board = {
    id: number
    name: string
    description?: string | null
    userId: number
}

export default function BoardClient() {
    const router = useRouter()
    const [boards, setBoards] = useState<Board[]>([])
    const [isLoading, startLoadTransition] = useTransition()
    const [isCreating, startCreateTransition] = useTransition()
    const [showModal, setShowModal] = useState(false)
    const [name, setName] = useState('')
    const [description, setDescription] = useState('')
    const [error, setError] = useState<string | null>(null)

    function fetchBoards() {
        startLoadTransition(async () => {
            const res = await getBoards()
            if (!res.status.error) {
                setBoards((res.result ?? []).filter((b): b is Board => b.id !== undefined))
            }
        })
    }

    useEffect(() => { fetchBoards() }, [])

    function handleCreate(e: React.FormEvent) {
        e.preventDefault()
        if (!name.trim()) return
        startCreateTransition(async () => {
            const res = await createBoard(name.trim(), description.trim() || undefined)
            if (!res.status.error) {
                setShowModal(false)
                setName('')
                setDescription('')
                fetchBoards()
            } else {
                setError(res.message || 'Failed to create board')
            }
        })
    }

    function handleDelete(id: number, e: React.MouseEvent) {
        e.stopPropagation()
        startLoadTransition(async () => {
            await deleteBoard(id)
            fetchBoards()
        })
    }

    return (
        <div className="min-h-screen bg-gray-50">

            <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-blue-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" />
                    </svg>
                    <span className="text-[15px] font-medium text-gray-900">My boards</span>
                </div>
                <button
                    onClick={() => setShowModal(true)}
                    className="flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-[13px] font-medium rounded-lg transition"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                    New board
                </button>
            </div>

            <div className="p-6">
                <p className="text-[11px] font-medium text-gray-400 uppercase tracking-wider mb-3">All boards</p>

                {isLoading ? (
                    <div className="text-[13px] text-gray-400">Loading...</div>
                ) : boards.length === 0 ? (
                    <div className="text-[13px] text-gray-400">No boards yet. Create one to get started.</div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                        {boards.map((board) => (
                            <BoardCard
                                key={board.id}
                                board={board}
                                onClick={() => router.push(`/todo/${board.id}`)}
                                onDelete={(e) => handleDelete(board.id, e)}
                            />
                        ))}
                    </div>
                )}
            </div>

            {showModal && (
                <FormModal
                    title="New board"
                    subtitle="Give your board a name to get started"
                    onClose={() => { setShowModal(false); setError(null) }}
                    onSubmit={handleCreate}
                    loading={isCreating}
                    submitLabel="Create"
                    loadingLabel="Creating..."
                >
                    <FormField
                        id="board-name"
                        label="Name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Product roadmap"
                        required
                        autoFocus
                    />
                    <FormField
                        id="board-desc"
                        label="Description"
                        optional
                        type="text"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="What is this board for?"
                    />
                    {error && (
                        <p className="text-[13px] text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">{error}</p>
                    )}
                </FormModal>
            )}
        </div>
    )
}