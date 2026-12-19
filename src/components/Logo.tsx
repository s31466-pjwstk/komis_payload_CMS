
export async function Logo({ className = '' }: { className?: string }) {

  return (
    <span className={`text-[28px] font-black leading-none tracking-tight sm:text-[32px] ${className}`}>
      <span className="text-brand">AUTO</span>KOMIS
    </span>
  )
}
