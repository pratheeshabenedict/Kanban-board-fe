interface FormFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string
  label: string
  optional?: boolean
}

export default function FormField({ id, label, optional, className, ...props }: FormFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-[13px] font-medium text-gray-700 mb-1.5">
        {label} {optional && <span className="text-gray-400 font-normal">(optional)</span>}
      </label>
      <input
        id={id}
        className="w-full h-10 px-3 text-[14px] bg-gray-50 border border-gray-300 rounded-lg text-gray-900 placeholder:text-gray-400 outline-none focus:border-blue-500 focus:bg-white focus:ring-[3px] focus:ring-blue-500/10 transition"
        {...props}
      />
    </div>
  )
}