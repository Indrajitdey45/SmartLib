import { Loader2, Search, X } from 'lucide-react'

export function Spinner({ label = 'Loading…' }) {
  return (
    <div className="flex items-center justify-center gap-2 py-6 text-sm text-[#49473F]">
      <Loader2 className="h-4 w-4 animate-spin text-[#D9541E]" aria-hidden="true" />
      <span>{label}</span>
    </div>
  )
}

const buttonVariants = {
  primary: 'bg-[#D9541E] text-[#111111] hover:bg-[#AA3700] hover:text-[#F3EEE3]',
  ghost: 'border border-[#CAC6BC] bg-[#F3EEE3] text-[#111111] hover:border-[#111111]',
  'danger-ghost': 'border border-[#CAC6BC] bg-transparent text-[#AA3700] hover:bg-[#AA3700]/10',
}

const buttonSizes = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2.5 text-sm',
}

export function Button({ children, variant = 'primary', size = 'md', loading = false, fullWidth = false, className = '', disabled, ...props }) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 ${buttonVariants[variant] || buttonVariants.primary} ${buttonSizes[size] || buttonSizes.md} ${fullWidth ? 'w-full' : ''} ${className}`}
      disabled={loading || disabled}
      {...props}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
      {children}
    </button>
  )
}

export function Card({ title, subtitle, actions, children, className = '' }) {
  return (
    <section className={`rounded-2xl border border-[#CAC6BC] bg-[#F5F0E5] ${className}`}>
      {(title || actions) && (
        <div className="flex items-start justify-between gap-4 border-b border-[#CAC6BC] px-5 py-4">
          <div>
            {title && <h3 className="text-base font-semibold text-[#111111]">{title}</h3>}
            {subtitle && <p className="mt-1 text-sm text-[#49473F]">{subtitle}</p>}
          </div>
          {actions && <div className="flex items-center gap-2">{actions}</div>}
        </div>
      )}
      <div className="p-5">{children}</div>
    </section>
  )
}

const badgeTones = {
  blue: 'border-[#CAC6BC] bg-[#111111]/5 text-[#111111]',
  purple: 'border-[#AA3700]/30 bg-[#AA3700]/10 text-[#AA3700]',
  slate: 'border-[#CAC6BC] bg-[#F3EEE3] text-[#49473F]',
  green: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  red: 'border-red-200 bg-red-50 text-red-700',
}

export function Badge({ children, tone = 'blue', dot = false }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${badgeTones[tone] || badgeTones.blue}`}>
      {dot && <i className="h-1.5 w-1.5 rounded-full bg-current" />}
      {children}
    </span>
  )
}

const controlClass = 'w-full rounded-lg border border-[#CAC6BC] bg-[#F3EEE3] px-3.5 py-2.5 text-sm text-[#111111] placeholder-[#7A776E] focus:outline-none focus:border-[#D9541E]'

export function Field({ label, error, hint, children }) {
  return (
    <label className="flex flex-col gap-1.5">
      {label && <span className="text-xs font-semibold text-[#111111]">{label}</span>}
      {children}
      {hint && <span className="text-xs text-[#7A776E]">{hint}</span>}
      {error && <span className="text-xs text-red-600">{error}</span>}
    </label>
  )
}

export function Input({ className = '', ...props }) {
  return <input className={`${controlClass} ${className}`} {...props} />
}

export function Select({ children, className = '', ...props }) {
  return <select className={`${controlClass} ${className}`} {...props}>{children}</select>
}

export function Textarea({ className = '', ...props }) {
  return <textarea className={`${controlClass} ${className}`} {...props} />
}

export function EmptyState({ title = 'Nothing here yet', description = '', action }) {
  return (
    <div className="flex flex-col items-center gap-2 py-10 text-center">
      <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#CAC6BC] bg-[#F3EEE3] text-lg text-[#7A776E]">⌕</div>
      <h4 className="text-sm font-semibold text-[#111111]">{title}</h4>
      {description && <p className="max-w-sm text-sm text-[#49473F]">{description}</p>}
      {action}
    </div>
  )
}

export function LoadingBlock({ label }) {
  return <div className="py-6"><Spinner label={label} /></div>
}

export function ErrorBlock({ message, onRetry }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
      <p>{message}</p>
      {onRetry && <Button variant="ghost" size="sm" onClick={onRetry}>Try again</Button>}
    </div>
  )
}

export function Modal({ open, onClose, title, children, footer, width = '560px' }) {
  if (!open) return null
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/50 p-4 backdrop-blur-sm"
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose?.() }}
    >
      <div className="w-full overflow-hidden rounded-2xl border border-[#CAC6BC] bg-[#F5F0E5] shadow-xl" style={{ maxWidth: width }} role="dialog" aria-modal="true">
        <div className="flex items-center justify-between border-b border-[#CAC6BC] px-5 py-4">
          <h3 className="text-base font-semibold text-[#111111]">{title}</h3>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded p-1 text-[#49473F] hover:bg-[#111111]/5 hover:text-[#111111]">
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="max-h-[70vh] overflow-y-auto p-5">{children}</div>
        {footer && <div className="flex justify-end gap-2 border-t border-[#CAC6BC] px-5 py-4">{footer}</div>}
      </div>
    </div>
  )
}

export function Pagination({ meta, onPage }) {
  if (!meta || meta.totalPages <= 1) return null
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#CAC6BC] px-5 py-4 text-xs text-[#49473F]">
      <span>Page {meta.page} of {meta.totalPages} · {meta.total} results</span>
      <div className="flex gap-2">
        <Button variant="ghost" size="sm" disabled={!meta.hasPrev} onClick={() => onPage(meta.page - 1)}>Previous</Button>
        <Button variant="ghost" size="sm" disabled={!meta.hasNext} onClick={() => onPage(meta.page + 1)}>Next</Button>
      </div>
    </div>
  )
}

export function SearchInput({ value, onChange, placeholder = 'Search…' }) {
  return (
    <div className="relative min-w-[200px] flex-1">
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A776E]" aria-hidden="true" />
      <input className={`${controlClass} pl-9`} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
    </div>
  )
}

export function DataTable({ columns = [], rows = [], loading = false, empty = 'No records found', onRowClick }) {
  if (loading) return <LoadingBlock />
  if (!rows.length) return <EmptyState title={empty} />
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm text-[#111111]">
        <thead className="border-b border-[#CAC6BC] text-xs uppercase tracking-wider text-[#49473F]">
          <tr>{columns.map((c) => <th key={c.key} className="px-4 py-3 font-semibold">{c.label}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr
              key={row._id || index}
              onClick={() => onRowClick?.(row)}
              className={`border-b border-[#CAC6BC]/70 last:border-0 ${onRowClick ? 'cursor-pointer hover:bg-[#F3EEE3]' : ''}`}
            >
              {columns.map((c) => (
                <td key={c.key} className="px-4 py-3 align-middle">
                  {c.render ? c.render(row) : (row[c.key] ?? '—')}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function SectionHeader({ title, subtitle, action }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div>
        <h2 className="text-lg font-semibold text-[#111111]">{title}</h2>
        {subtitle && <p className="mt-1 text-sm text-[#49473F]">{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}

export function FormGrid({ children }) {
  return <div className="grid gap-4 sm:grid-cols-2">{children}</div>
}
