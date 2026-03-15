import { X } from 'lucide-react'

interface TagFilterProps {
  tags: string[]
  selectedTag: string | null
  onSelectTag: (tag: string | null) => void
}

export function TagFilter({ tags, selectedTag, onSelectTag }: TagFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onSelectTag(null)}
        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
          selectedTag === null
            ? 'bg-[var(--accent)] text-[var(--text-primary)]'
            : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
        }`}
      >
        All Posts
      </button>
      
      {tags.map((tag) => (
        <button
          key={tag}
          onClick={() => onSelectTag(tag)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
            selectedTag === tag
              ? 'bg-[var(--accent)] text-[var(--text-primary)]'
              : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          {tag}
          {selectedTag === tag && (
            <X size={14} onClick={(e) => {
              e.stopPropagation()
              onSelectTag(null)
            }} />
          )}
        </button>
      ))}
    </div>
  )
}
