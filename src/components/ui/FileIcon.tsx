import { FileText, Folder, FolderOpen, Image, FileCode, File } from 'lucide-react'

interface FileIconProps {
  type?: 'folder' | 'folder-open' | 'document' | 'code' | 'image' | 'file'
  className?: string
  size?: number
}

export function FileIcon({ type = 'file', className = '', size = 24 }: FileIconProps) {
  const iconProps = { size, className }

  switch (type) {
    case 'folder':
      return <Folder {...iconProps} className={`text-blue-500 ${className}`} />
    case 'folder-open':
      return <FolderOpen {...iconProps} className={`text-blue-500 ${className}`} />
    case 'document':
      return <FileText {...iconProps} className={`text-gray-500 ${className}`} />
    case 'code':
      return <FileCode {...iconProps} className={`text-green-500 ${className}`} />
    case 'image':
      return <Image {...iconProps} className={`text-purple-500 ${className}`} />
    default:
      return <File {...iconProps} className={`text-gray-400 ${className}`} />
  }
}

interface FileItemProps {
  name: string
  type?: 'folder' | 'folder-open' | 'document' | 'code' | 'image' | 'file'
  size?: string
  modified?: string
  onClick?: () => void
  view?: 'icon' | 'list'
}

export function FileItem({ name, type = 'file', size, modified, onClick, view = 'list' }: FileItemProps) {
  if (view === 'icon') {
    return (
      <button
        onClick={onClick}
        className="flex flex-col items-center gap-2 p-3 rounded hover:bg-[var(--window-hover)] dark:hover:bg-[var(--window-hover-dark)] transition-colors group"
      >
        <FileIcon type={type} size={48} />
        <span className="text-sm text-[var(--text-primary)] text-center break-words max-w-[100px]">
          {name}
        </span>
      </button>
    )
  }

  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-3 px-4 py-2 hover:bg-[var(--window-hover)] dark:hover:bg-[var(--window-hover-dark)] transition-colors group text-left"
    >
      <FileIcon type={type} size={20} />
      <span className="flex-1 text-sm text-[var(--text-primary)] truncate">{name}</span>
      {size && <span className="text-xs text-[var(--text-secondary)] w-20 text-right">{size}</span>}
      {modified && <span className="text-xs text-[var(--text-secondary)] w-32 text-right hidden md:block">{modified}</span>}
    </button>
  )
}
