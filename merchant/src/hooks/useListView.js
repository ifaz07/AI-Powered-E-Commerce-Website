import { useCallback, useMemo, useState } from 'react'

export const PAGE_SIZE = 6

// Filters, sorting and paging for one table or list. match(item, filters) and compare(a, b, filters) must be
// defined outside the component so they stay the same between renders. Changing a filter goes back to page one.
export function useListView(items, { initial, match, compare, pageSize = PAGE_SIZE }) {
  const [filters, setFilters] = useState(initial)
  const [page, setPage] = useState(0)

  const setFilter = useCallback((name, value) => {
    setFilters((current) => ({ ...current, [name]: value }))
    setPage(0)
  }, [])

  const matching = useMemo(() => {
    const found = items.filter((item) => match(item, filters))
    return compare ? found.sort((a, b) => compare(a, b, filters)) : found
  }, [items, filters, match, compare])

  const pages = Math.max(1, Math.ceil(matching.length / pageSize))
  const current = Math.min(page, pages - 1)
  const visible = useMemo(() => matching.slice(current * pageSize, (current + 1) * pageSize), [matching, current, pageSize])

  return { filters, setFilter, matching, visible, page: current, setPage, total: matching.length, pageSize }
}

// How many items each tab would show, for the small number next to the tab name.
export const countByTab = (items, tabs) => Object.fromEntries(tabs.map(({ id, test }) => [id, items.filter(test).length]))
