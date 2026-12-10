export const formatDate = (value) => {
  if (!value) return '—'
  return new Date(value).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
}

export const formatDateTime = (value) => {
  if (!value) return '—'
  return new Date(value).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })
}

export const daysUntil = (value) => {
  if (!value) return null
  return Math.ceil((new Date(value) - new Date()) / 86400000)
}

export const titleCase = (value) => String(value || '').replace(/(^|\s)\S/g, (c) => c.toUpperCase())

export const initials = (name) => String(name || 'U').split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase()

export const pluralize = (count, word) => `${count} ${word}${count === 1 ? '' : 's'}`
