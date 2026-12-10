import { useState } from 'react'
import { toast } from 'sonner'
import { api } from '../../api/client.js'
import { useFetch } from '../../hooks/useFetch.js'
import { useAuth } from '../../contexts/AuthContext.jsx'
import { Badge, Button, Card, DataTable, Field, Input, Modal, Pagination, SearchInput, Select } from '../../components/ui/index.jsx'
import { formatDateTime } from '../../utils/format.js'

export function AdminUsers() {
  const { user: me } = useAuth()
  const [filters, setFilters] = useState({ q: '', role: '', page: 1, limit: 10 })
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'librarian', department: 'CSE', semester: '' })
  const [busy, setBusy] = useState(false)
  const query = new URLSearchParams(Object.entries(filters).filter(([, v]) => v !== '')).toString()
  const list = useFetch(`/users?${query}`)

  const create = async (e) => {
    e.preventDefault(); setBusy(true)
    try {
      await api.post('/users', { ...form, semester: form.semester ? Number(form.semester) : null })
      toast('User created'); setOpen(false); list.reload()
    } catch (err) { toast(err.message, { type: 'error' }); } finally { setBusy(false) }
  }
  const changeRole = async (row, role) => {
    try { await api.put(`/users/${row._id}`, { role }); toast('Role updated'); list.reload(); }
    catch (err) { toast(err.message, { type: 'error' }); }
  }
  const deactivate = async (row) => {
    if (!window.confirm(`Deactivate ${row.name}?`)) return
    try { await api.delete(`/users/${row._id}`); toast('User deactivated'); list.reload(); }
    catch (err) { toast(err.message, { type: 'error' }); }
  }

  const columns = [
    { key: 'name', label: 'User', render: (u) => <><strong>{u.name}</strong><br /><small className="text-[#7A776E]">{u.email}</small></> },
    { key: 'role', label: 'Role', render: (u) => <Badge tone={u.role === 'admin' ? 'purple' : u.role === 'librarian' ? 'blue' : 'slate'}>{u.role}</Badge> },
    { key: 'department', label: 'Department' },
    { key: 'status', label: 'Status', render: (u) => <Badge tone={u.isActive ? 'green' : 'red'}>{u.isActive ? 'Active' : 'Inactive'}</Badge> },
    { key: 'lastLogin', label: 'Last login', render: (u) => formatDateTime(u.lastLogin) },
    { key: 'actions', label: 'Actions', render: (u) => u._id !== me?._id ? (
      <div className="flex flex-wrap items-center gap-2">
        <Select value={u.role} onChange={(e) => changeRole(u, e.target.value)}>
          <option value="student">Student</option><option value="librarian">Librarian</option><option value="admin">Admin</option>
        </Select>
        {u.isActive && <Button size="sm" variant="danger-ghost" onClick={() => deactivate(u)}>Deactivate</Button>}
      </div>
    ) : 'You' },
  ]

  return (
    <div className="min-h-screen bg-[#F3EEE3] px-4 py-8 text-[#111111] md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Users &amp; roles</h1>
            <p className="mt-1 text-sm text-[#49473F]">Only administrators can manage librarians, roles and access.</p>
          </div>
          <Button onClick={() => setOpen(true)}>+ Create user</Button>
        </div>
        <Card>
          <div className="flex flex-wrap items-center gap-3 p-5">
            <SearchInput value={filters.q} onChange={(q) => setFilters({ ...filters, q, page: 1 })} placeholder="Search users…" />
            <Select value={filters.role} onChange={(e) => setFilters({ ...filters, role: e.target.value, page: 1 })}>
              <option value="">All roles</option><option value="student">Student</option><option value="librarian">Librarian</option><option value="admin">Admin</option>
            </Select>
          </div>
          <DataTable columns={columns} rows={list.data || []} loading={list.loading} empty="No users found" />
          <Pagination meta={list.meta} onPage={(page) => setFilters({ ...filters, page })} />
        </Card>
        <Modal open={open} onClose={() => setOpen(false)} title="Create a user" footer={
          <><Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button><Button onClick={create} loading={busy}>Create</Button></>
        }>
          <form onSubmit={create} className="flex flex-col gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Name"><Input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></Field>
              <Field label="Email"><Input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></Field>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Password"><Input type="password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></Field>
              <Field label="Role"><Select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}><option value="librarian">Librarian</option><option value="student">Student</option><option value="admin">Admin</option></Select></Field>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Department"><Input value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} /></Field>
              <Field label="Semester"><Input type="number" min="1" max="12" value={form.semester} onChange={(e) => setForm({ ...form, semester: e.target.value })} /></Field>
            </div>
          </form>
        </Modal>
      </div>
    </div>
  )
}

export function AdminSettings() {
  const settings = useFetch('/settings')
  const [values, setValues] = useState(null)
  const [busy, setBusy] = useState(false)
  const current = values || settings.data || {}

  const save = async (key) => {
    setBusy(true)
    try { await api.put(`/settings/${key}`, { value: current[key] }); toast(`${key} updated`); settings.reload(); setValues(null); }
    catch (err) { toast(err.message, { type: 'error' }); } finally { setBusy(false) }
  }

  const descriptions = {
    dailyFineRate: 'Currency charged per overdue day (Fine = overdue days × rate)',
    loanDays: 'Default number of days a book may be borrowed',
    maxBorrowings: 'Maximum simultaneous active loans per student',
    maxRenewals: 'Maximum renewals per borrowing',
    reservationExpiryHours: 'Time a student has to collect a reserved book',
    dueSoonReminderDays: 'Send reminders this many days before the due date',
    selfIssueEnabled: 'Allow students to issue available books themselves',
    maxUnpaidFines: 'Block issuing when pending fines reach this amount (0 disables)',
    fineRounding: 'Decimal places for fine amounts',
  }

  return (
    <div className="min-h-screen bg-[#F3EEE3] px-4 py-8 text-[#111111] md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-5">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">System settings</h1>
          <p className="mt-1 text-sm text-[#49473F]">Library rules configured by the administrator.</p>
        </div>
        {settings.loading ? (
          <Card><p className="p-5 text-sm text-[#49473F]">Loading settings…</p></Card>
        ) : (
          <Card>
            <div className="divide-y divide-[#CAC6BC]">
              {Object.entries(current).map(([key, value]) => (
                <div key={key} className="flex flex-wrap items-start justify-between gap-4 py-4 first:pt-0 last:pb-0">
                  <div>
                    <strong className="text-sm text-[#111111]">{key}</strong>
                    <p className="mt-1 text-sm text-[#49473F]">{descriptions[key]}</p>
                  </div>
                  <div className="flex w-full items-center gap-2 sm:w-auto">
                    <div className="w-full sm:w-40">
                      {typeof value === 'boolean' ? (
                        <Select value={String(value)} onChange={(e) => setValues({ ...current, [key]: e.target.value === 'true' })}>
                          <option value="true">Enabled</option><option value="false">Disabled</option>
                        </Select>
                      ) : (
                        <Input type="number" value={value} onChange={(e) => setValues({ ...current, [key]: Number(e.target.value) })} />
                      )}
                    </div>
                    <Button size="sm" loading={busy} onClick={() => save(key)}>Save</Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}

export function AdminLogs() {
  const [filters, setFilters] = useState({ page: 1, limit: 20, action: '' })
  const query = new URLSearchParams(Object.entries(filters).filter(([, v]) => v !== '')).toString()
  const logs = useFetch(`/activity-logs?${query}`)
  const columns = [
    { key: 'createdAt', label: 'Time', render: (l) => formatDateTime(l.createdAt) },
    { key: 'actor', label: 'Actor', render: (l) => l.actorId?.name || l.actorRole },
    { key: 'action', label: 'Action', render: (l) => <Badge tone={l.severity === 'error' ? 'red' : 'blue'}>{l.action}</Badge> },
    { key: 'description', label: 'Description' },
    { key: 'ip', label: 'IP' },
  ]
  return (
    <div className="min-h-screen bg-[#F3EEE3] px-4 py-8 text-[#111111] md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-5">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Activity logs</h1>
          <p className="mt-1 text-sm text-[#49473F]">Audit trail of significant system events.</p>
        </div>
        <Card>
          <div className="flex flex-wrap items-center gap-3 p-5">
            <SearchInput value={filters.action} onChange={(action) => setFilters({ ...filters, action, page: 1 })} placeholder="Filter by action…" />
          </div>
          <DataTable columns={columns} rows={logs.data || []} loading={logs.loading} empty="No activity logged" />
          <Pagination meta={logs.meta} onPage={(page) => setFilters({ ...filters, page })} />
        </Card>
      </div>
    </div>
  )
}
