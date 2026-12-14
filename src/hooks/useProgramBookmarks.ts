import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'qetc-program-bookmarks'

function readIds(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as unknown
    if (!Array.isArray(parsed)) return []
    return parsed.filter((x): x is string => typeof x === 'string')
  } catch {
    return []
  }
}

export function useProgramBookmarks() {
  const [ids, setIds] = useState<string[]>(() => readIds())

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ids))
    } catch {
      /* ignore quota */
    }
  }, [ids])

  const toggle = useCallback((programId: string) => {
    setIds((prev) =>
      prev.includes(programId) ? prev.filter((id) => id !== programId) : [...prev, programId],
    )
  }, [])

  const isBookmarked = useCallback((programId: string) => ids.includes(programId), [ids])

  return { bookmarkedIds: ids, toggle, isBookmarked }
}
