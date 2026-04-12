import { Wifi, Battery } from 'lucide-react'

export function MenuBar() {
  const currentTime = new Date().toLocaleTimeString('en-US', { 
    hour: 'numeric', 
    minute: '2-digit',
    hour12: true 
  })
  const currentDate = new Date().toLocaleDateString('en-US', { 
    weekday: 'short', 
    month: 'short', 
    day: 'numeric' 
  })

  return (
    <div className="flex h-7 items-center justify-between border-b border-white/10 bg-black/30 px-3 text-xs text-white backdrop-blur-md sm:justify-end sm:px-4 sm:text-sm">
      <div className="font-semibold tracking-[0.01em] sm:hidden">{currentTime}</div>

      <div className="flex items-center gap-2 sm:gap-4">
        <Wifi size={14} className="text-white" />
        <Battery size={14} className="hidden text-white sm:block" />
        <div className="flex items-center gap-1.5 sm:gap-2">
          <span className="hidden font-medium sm:inline">{currentDate}</span>
          <span className="hidden sm:inline">{currentTime}</span>
        </div>
      </div>
    </div>
  )
}
