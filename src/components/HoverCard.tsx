'use client'

export default function HoverCard({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div 
      className={`group relative overflow-hidden rounded-xl bg-white border border-gray-200 
        transition-all duration-300 ease-out
        hover:border-gray-300 hover:shadow-xl hover:scale-[1.02] hover:-translate-y-1
        ${className}`}
    >
      {/* Glow effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 via-purple-500/0 to-pink-500/0 
        group-hover:from-blue-500/5 group-hover:via-purple-500/5 group-hover:to-pink-500/5
        transition-all duration-300" />
      
      {/* Border glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-20 blur" />
      </div>
      
      {/* Content */}
      <div className="relative z-10">{children}</div>
    </div>
  )
}
