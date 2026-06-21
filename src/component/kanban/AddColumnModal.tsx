import { useState } from 'react'

interface AddColumnModalProps {
  onClose: () => void
  onConfirm: (name: string) => Promise<void>
}

export default function AddColumnModal({ onClose, onConfirm }: AddColumnModalProps) {
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim()) return
    setLoading(true)
    await onConfirm(name.trim())
    setLoading(false)
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl border border-gray-200 p-6 w-full max-w-sm mx-4">
        <h2 className="text-[16px] font-medium text-gray-900 mb-1">New column</h2>
        <p className="text-[13px] text-gray-500 mb-5">Add a new column to this board</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="col-name" className="block text-[13px] font-medium text-gray-700 mb-1.5">
              Column name
            </label>
            <input
              id="col-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. In progress"
              required
              autoFocus
              className="w-full h-10 px-3 text-[14px] bg-gray-50 border border-gray-300 rounded-lg text-gray-900 placeholder:text-gray-400 outline-none focus:border-blue-500 focus:bg-white focus:ring-[3px] focus:ring-blue-500/10 transition"
            />
          </div>

          <div className="flex gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 h-10 border border-gray-300 text-gray-700 text-[13px] font-medium rounded-lg hover:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 h-10 bg-blue-600 hover:bg-blue-700 text-white text-[13px] font-medium rounded-lg transition disabled:opacity-60"
            >
              {loading ? 'Adding...' : 'Add'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}