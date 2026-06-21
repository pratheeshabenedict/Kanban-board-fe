import { ButtonHTMLAttributes } from 'react'

interface AuthButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean
  loadingText?: string
}

export default function AuthButton({
  loading = false,
  loadingText = 'Loading…',
  children,
  disabled,
  ...rest
}: AuthButtonProps) {
  return (
    <button
      disabled={disabled || loading}
      className="w-full h-[46px] bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white text-[15px] font-medium rounded-lg transition disabled:opacity-60 disabled:cursor-not-allowed"
      {...rest}
    >
      {loading ? loadingText : children}
    </button>
  )
}