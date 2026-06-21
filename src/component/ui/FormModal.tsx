interface FormModalProps {
  title: string
  subtitle: string
  onClose: () => void
  onSubmit: (e: React.FormEvent) => void
  loading: boolean
  submitLabel: string
  loadingLabel: string
  children: React.ReactNode
}

export default function FormModal({
  title,
  subtitle,
  onClose,
  onSubmit,
  loading,
  submitLabel,
  loadingLabel,
  children,
}: FormModalProps) {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl border border-gray-200 p-6 w-full max-w-sm mx-4">
        <h2 className="text-[16px] font-medium text-gray-900 mb-1">{title}</h2>
        <p className="text-[13px] text-gray-500 mb-5">{subtitle}</p>

        <form onSubmit={onSubmit} className="space-y-4">
          {children}

          <div className="flex gap-2.5 pt-1">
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
              {loading ? loadingLabel : submitLabel}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}