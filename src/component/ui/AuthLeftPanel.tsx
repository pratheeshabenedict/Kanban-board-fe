interface AuthLeftPanelProps {
  title: string
  subtitle: string
  brandName?: string
}

export default function AuthLeftPanel({
  title,
  subtitle,
  brandName = 'Acme Corp',
}: AuthLeftPanelProps) {
  return (
    <div className="hidden lg:flex flex-col w-1/2 bg-blue-700 px-12 py-12">
      <div className="mb-auto mt-64">
        <h2 className="text-white text-[26px] font-medium leading-snug mb-3">{title}</h2>
        <p className="text-white/65 text-sm leading-relaxed">{subtitle}</p>
      </div>
    </div>
  )
}