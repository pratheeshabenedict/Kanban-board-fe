import { useState } from 'react'
import FormModal from '@/component/ui/FormModal'
import FormField from '../ui/FormField'

interface AddTaskModalProps {
  onClose: () => void
  onConfirm: (title: string, description?: string) => Promise<void>
}

export default function AddTaskModal({ onClose, onConfirm }: AddTaskModalProps) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!title.trim()) return
    setLoading(true)
    await onConfirm(title.trim(), description.trim() || undefined)
    setLoading(false)
  }

  return (
    <FormModal
      title="New task"
      subtitle="Add a task to this column"
      onClose={onClose}
      onSubmit={handleSubmit}
      loading={loading}
      submitLabel="Add"
      loadingLabel="Adding..."
    >
      <FormField
        id="task-title"
        label="Title"
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="e.g. Design the homepage"
        required
        autoFocus
      />
      <FormField
        id="task-desc"
        label="Description"
        optional
        type="text"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Any extra details"
      />
    </FormModal>
  )
}