import type { Employee } from '../types'
import { departmentStyle, initials } from '../lib/departmentStyles'

interface EmployeeTableProps {
  employees: Employee[]
  onEdit: (employee: Employee) => void
  onDelete: (employee: Employee) => void
  hasAnyEmployees: boolean
}

function DepartmentBadge({ department }: { department: string }) {
  const style = departmentStyle(department)
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${style.bg} ${style.text} ${style.ring}`}
    >
      {department}
    </span>
  )
}

function Avatar({ name }: { name: string }) {
  return (
    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink font-mono text-xs font-medium text-brass-soft">
      {initials(name)}
    </span>
  )
}

function ActionButtons({
  onEdit,
  onDelete,
}: {
  onEdit: () => void
  onDelete: () => void
}) {
  return (
    <div className="flex items-center gap-1.5">
      <button
        type="button"
        onClick={onEdit}
        aria-label="Edit employee"
        title="Edit"
        className="rounded-sm2 p-2 text-muted transition hover:bg-brass-soft hover:text-brass-dark"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path
            d="M11.3 2.3a1.5 1.5 0 0 1 2.1 2.1L5.5 12.3l-2.9.6.6-2.9 8.1-7.7Z"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      <button
        type="button"
        onClick={onDelete}
        aria-label="Delete employee"
        title="Delete"
        className="rounded-sm2 p-2 text-muted transition hover:bg-brick-soft hover:text-brick"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path
            d="M3 4.5h10M6.5 4.5V3a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v1.5M4.5 4.5v8a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1v-8"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  )
}

export default function EmployeeTable({
  employees,
  onEdit,
  onDelete,
  hasAnyEmployees,
}: EmployeeTableProps) {
  if (employees.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-sm2 border border-dashed border-line bg-paper-raised px-6 py-16 text-center">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-paper">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <circle cx="9" cy="9" r="6" stroke="#6B6558" strokeWidth="1.4" />
            <path d="M13.5 13.5L17 17" stroke="#6B6558" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        </div>
        <p className="font-display text-lg text-ink">
          {hasAnyEmployees ? 'No matches found' : 'The roster is empty'}
        </p>
        <p className="mt-1 max-w-xs text-sm text-muted">
          {hasAnyEmployees
            ? 'Try a different name, email, or department.'
            : 'Add your first employee to start building the roster.'}
        </p>
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-sm2 border border-line bg-paper-raised shadow-card">
      {/* Desktop / tablet table */}
      <table className="hidden w-full text-left sm:table">
        <thead>
          <tr className="border-b border-line bg-paper/60">
            <th className="w-16 px-5 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
  ID
</th>
            <th className="px-3 py-3 text-xs font-medium uppercase tracking-[0.1em] text-muted">
              Name
            </th>
            <th className="px-3 py-3 text-xs font-medium uppercase tracking-[0.1em] text-muted">
              Email
            </th>
            <th className="px-3 py-3 text-xs font-medium uppercase tracking-[0.1em] text-muted">
              Department
            </th>
            <th className="px-3 py-3 text-xs font-medium uppercase tracking-[0.1em] text-muted">
              Role
            </th>
            <th className="px-5 py-3 text-right text-xs font-medium uppercase tracking-[0.1em] text-muted">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {employees.map((employee, index) => (
            <tr
              key={employee.id}
              className="border-b border-line/70 transition last:border-b-0 hover:bg-paper/50"
            >
              <td className="px-5 py-3.5 font-mono text-xs text-muted">
  {index + 1}
</td>
              <td className="px-3 py-3.5">
                <div className="flex items-center gap-3">
                  <Avatar name={employee.name} />
                  <span className="font-medium text-ink">{employee.name}</span>
                </div>
              </td>
              <td className="px-3 py-3.5 text-sm text-muted">{employee.email}</td>
              <td className="px-3 py-3.5">
                <DepartmentBadge department={employee.department} />
              </td>
              <td className="px-3 py-3.5 text-sm text-ink">{employee.role}</td>
              <td className="px-5 py-3.5">
                <div className="flex justify-end">
                  <ActionButtons
                    onEdit={() => onEdit(employee)}
                    onDelete={() => onDelete(employee)}
                  />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Mobile stacked cards */}
      <ul className="divide-y divide-line sm:hidden">
        {employees.map((employee, index) => (
          <li key={employee.id} className="px-4 py-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <Avatar name={employee.name} />
                <div>
                  <p className="font-medium text-ink">{employee.name}</p>
                  <p className="text-sm text-muted">{employee.email}</p>
                </div>
              </div>
              <span className="font-mono text-[11px] text-muted">
  {index + 1}
</span>
            </div>
            <div className="mt-3 flex items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <DepartmentBadge department={employee.department} />
                <span className="text-sm text-ink">{employee.role}</span>
              </div>
              <ActionButtons
                onEdit={() => onEdit(employee)}
                onDelete={() => onDelete(employee)}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
