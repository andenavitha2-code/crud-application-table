import { useMemo, useState } from 'react'
import EmployeeForm from './components/EmployeeForm'
import EmployeeTable from './components/EmployeeTable'
import SearchBar from './components/SearchBar'
import Modal from './components/Modal'
import ConfirmDialog from './components/ConfirmDialog'
import ToastStack from './components/Toast'
import { useEmployees } from './hooks/useEmployees'
import { useToasts } from './hooks/useToasts'
import type { Employee, EmployeeDraft } from './types'

type ModalState =
  | { mode: 'closed' }
  | { mode: 'add' }
  | { mode: 'edit'; employee: Employee }

export default function App() {
  const { employees, addEmployee, updateEmployee, deleteEmployee, emailExists } =
    useEmployees()
  const { toasts, notify, dismiss } = useToasts()

  const [query, setQuery] = useState('')
  const [modal, setModal] = useState<ModalState>({ mode: 'closed' })
  const [pendingDelete, setPendingDelete] = useState<Employee | null>(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return employees
    return employees.filter((emp) =>
      [emp.name, emp.email, emp.department, emp.role].some((field) =>
        field.toLowerCase().includes(q),
      ),
    )
  }, [employees, query])

  const closeModal = () => setModal({ mode: 'closed' })

  const handleCreate = (draft: EmployeeDraft) => {
    addEmployee(draft)
    notify('success', `${draft.name} was added to the roster.`)
    closeModal()
  }

  const handleUpdate = (id: string, draft: EmployeeDraft) => {
    updateEmployee(id, draft)
    notify('success', `${draft.name}\u2019s record was updated.`)
    closeModal()
  }

  const confirmDelete = () => {
    if (!pendingDelete) return
    deleteEmployee(pendingDelete.id)
    notify('error', `${pendingDelete.name} was removed from the roster.`)
    setPendingDelete(null)
  }

  return (
    <div className="min-h-screen bg-paper text-ink">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
        <header className="mb-10 border-b border-line pb-8">
          <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.22em] text-brass-dark">
            Human Resources &middot; Internal
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="font-display text-4xl text-ink sm:text-5xl">
                Personnel Roster
              </h1>
              <p className="mt-2 max-w-md text-sm text-muted">
                Add, update, and retire employee records. Changes are saved to
                this browser automatically.
              </p>
            </div>
            <div className="flex items-baseline gap-2 sm:flex-col sm:items-end">
              <span className="font-display text-3xl text-ink">
                {employees.length}
              </span>
              <span className="text-xs uppercase tracking-[0.12em] text-muted">
                {employees.length === 1 ? 'employee on file' : 'employees on file'}
              </span>
            </div>
          </div>
        </header>

        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <SearchBar value={query} onChange={setQuery} resultCount={filtered.length} />
          <button
            type="button"
            onClick={() => setModal({ mode: 'add' })}
            className="inline-flex items-center justify-center gap-2 rounded-sm2 bg-ink px-4 py-2.5 text-sm font-medium text-paper-raised shadow-card transition hover:bg-ink-light active:scale-[0.98]"
          >
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
              <path d="M7.5 2.5v10M2.5 7.5h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            Add employee
          </button>
        </div>

        <EmployeeTable
          employees={filtered}
          onEdit={(employee) => setModal({ mode: 'edit', employee })}
          onDelete={(employee) => setPendingDelete(employee)}
          hasAnyEmployees={employees.length > 0}
        />
      </div>

      {modal.mode === 'add' && (
        <Modal title="Add employee" eyebrow="New record" onClose={closeModal}>
          <EmployeeForm
            onSubmit={handleCreate}
            onCancel={closeModal}
            emailTaken={(email) => emailExists(email)}
          />
        </Modal>
      )}

      {modal.mode === 'edit' && (
        <Modal title="Edit employee" eyebrow={`Record #${modal.employee.id}`} onClose={closeModal}>
          <EmployeeForm
            initial={modal.employee}
            onSubmit={(draft) => handleUpdate(modal.employee.id, draft)}
            onCancel={closeModal}
            emailTaken={(email) => emailExists(email, modal.employee.id)}
          />
        </Modal>
      )}

      {pendingDelete && (
        <ConfirmDialog
          name={pendingDelete.name}
          onConfirm={confirmDelete}
          onCancel={() => setPendingDelete(null)}
        />
      )}

      <ToastStack toasts={toasts} onDismiss={dismiss} />
    </div>
  )
}
