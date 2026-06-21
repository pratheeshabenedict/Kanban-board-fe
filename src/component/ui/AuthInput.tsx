import { InputHTMLAttributes } from 'react'

interface AuthInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
}

export default function AuthInput({ label, id, ...rest }: AuthInputProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-[13px] font-medium text-gray-700 mb-1.5">
        {label}
      </label>
      <input
        id={id}
        className="w-full h-11 px-3.5 text-[15px] bg-gray-50 border border-gray-300 rounded-lg text-gray-900 placeholder:text-gray-400 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-[3px] focus:ring-blue-500/10"
        {...rest}
      />
    </div>
  )
}