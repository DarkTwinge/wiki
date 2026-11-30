import type { ContentNavigationItem } from '@nuxt/content'

/** Strip trailing slashes so '/a/b/' (GitHub Pages) matches '/a/b' (navigation paths). */
export function normalizePath(path: string): string {
  return path.replace(/\/+$/, '') || '/'
}

/**
 * Mark which navigation groups should start open: only the ones that contain
 * the current page. Nuxt UI's own check compares paths exactly, so it fails
 * when the URL has a trailing slash, which static hosting adds.
 */
export function withOpenState(items: ContentNavigationItem[], currentPath: string): ContentNavigationItem[] {
  const path = normalizePath(currentPath)
  return items.map((item) => {
    const children = item.children ? withOpenState(item.children, path) : undefined
    const open = normalizePath(item.path) === path || !!children?.some(child => child.defaultOpen)
    return { ...item, children, defaultOpen: open }
  })
}
