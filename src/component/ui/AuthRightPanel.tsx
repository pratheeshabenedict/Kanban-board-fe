interface AuthRightPanelProps {
  children: React.ReactNode
}

export default function AuthRightPanel({ children }: AuthRightPanelProps) {
  return (
    <div className="flex w-full lg:w-1/2 items-center justify-center px-8 py-12 bg-white">
      <div className="w-full max-w-[340px]">
        {children}
      </div>
    </div>
  )
}