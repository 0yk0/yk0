import { motion } from 'framer-motion'
import { useLocation, Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { sidebarSections } from './navigation'

interface SidebarProps {
  onNavigate?: () => void
}

export function Sidebar({ onNavigate }: SidebarProps) {
  const location = useLocation()
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768

  const isActive = (path?: string) => {
    if (!path) return false
    return location.pathname === path || location.pathname.startsWith(path + '/')
  }

  return (
    <aside className="flex h-full flex-col bg-[#1a1a1a]">
      <div className="flex-1 p-4 sm:p-4">
        {/* Favorites Section */}
        <div className="mb-6">
          <h3 className="mb-3 flex items-center gap-2 px-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
            <ChevronRight size={12} className="text-gray-500" />
            Favorites
          </h3>
          <nav aria-label="Main navigation">
            <ul className="space-y-0.5" role="list">
              {sidebarSections.favorites.map((item) => {
                const active = isActive(item.path)
                const Icon = item.icon
                
                return (
                  <motion.li 
                    key={item.id}
                    whileHover={{ x: 2 }}
                    transition={{ duration: 0.15, ease: 'easeOut' }}
                  >
                    <Link
                      to={item.path!}
                      onClick={onNavigate}
                      className={`
                        flex items-center gap-3 rounded-xl px-3 py-3
                        transition-all duration-150
                        ${active 
                          ? 'bg-blue-600/20 text-blue-400 font-medium' 
                          : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'
                        }
                      `}
                    >
                      <Icon size={18} className={active ? 'text-blue-400' : 'text-gray-500'} />
                        <span className="text-sm">{item.label}</span>
                        {active && (
                        <motion.div
                          layoutId="activeIndicator"
                          className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-400"
                          transition={{ duration: 0.2 }}
                        />
                      )}
                    </Link>
                  </motion.li>
                )
              })}
            </ul>
          </nav>
        </div>

        {/* Divider */}
        <div className="my-4 border-t border-[#2c2c2e]" />

        {/* Quick Access Section */}
        <div>
          <h3 className="mb-3 flex items-center gap-2 px-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
            <ChevronRight size={12} className="text-gray-500" />
            Quick Access
          </h3>
          <ul className="space-y-0.5" role="list">
            {sidebarSections.quick.map((item) => {
              const Icon = item.icon
              
              return (
                <motion.li 
                  key={item.id}
                  whileHover={{ x: 2 }}
                  transition={{ duration: 0.15, ease: 'easeOut' }}
                >
                  <a
                    href={item.href}
                    download={item.download}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    onClick={onNavigate}
                    className="flex items-center gap-3 rounded-xl px-3 py-3 text-gray-400 transition-all duration-150 hover:bg-white/5 hover:text-gray-200"
                  >
                    <Icon size={18} className="text-gray-500" />
                    <span className="text-sm">{item.label}</span>
                  </a>
                </motion.li>
              )
            })}
          </ul>
        </div>
      </div>

      {/* macOS-style status bar at bottom */}
      {!isMobile && (
        <div className="border-t border-[#2c2c2e] bg-[#161616] px-4 py-3">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span>Available</span>
            </div>
            <span className="mx-1">•</span>
            <span>7 items</span>
          </div>
        </div>
      )}
    </aside>
  )
}
