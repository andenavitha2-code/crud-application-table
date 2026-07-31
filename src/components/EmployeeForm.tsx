import { useState } from 'react'
import type { FormEvent } from 'react'
import type { Employee, EmployeeDraft, FieldErrors } from '../types'
import { DEPARTMENTS } from '../types'

interface EmployeeFormProps {
  initial?: Employee
  onSubmit: (draft: EmployeeDraft) => void
  onCancel: () => void
  emailTaken: (email: string) => boolean
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(draft: EmployeeDraft, emailTaken: (email: string) => boolean): FieldErrors {
  const errors: FieldErrors = {}

  if (!draft.name.trim()) {
    errors.name = 'Enter the employee\u2019s full name.'
  } else if (draft.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.'
  }

  if (!draft.email.trim()) {
    errors.email = 'Enter an email address.'
  } else if (!EMAIL_PATTERN.test(draft.email.trim())) {
    errors.email = 'Enter a valid email address.'
  } else if (emailTaken(draft.email.trim())) {
    errors.email = 'This email is already on the roster.'
  }

  if (!draft.department) {
    errors.department = 'Select a department.'
  }

  if (!draft.role.trim()) {
    errors.role = 'Enter a job role or title.'
  }

  return errors
}

export default function EmployeeForm({
  initial,
  onSubmit,
  onCancel,
  emailTaken,
}: EmployeeFormProps) {
  const [draft, setDraft] = useState<EmployeeDraft>({
    name: initial?.name ?? '',
    email: initial?.email ?? '',
    department: initial?.department ?? '',
    role: initial?.role ?? '',
  })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})

  const field = (key: keyof EmployeeDraft, value: string) => {
    setDraft((prev) => ({ ...prev, [key]: value }))
  }

  const handleBlur = (key: keyof EmployeeDraft) => {
    setTouched((prev) => ({ ...prev, [key]: true }))
    setErrors(validate(draft, (email) => emailTaken(email)))
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const nextErrors = validate(draft, (email) => emailTaken(email))
    setErrors(nextErrors)
    setTouched({ name: true, email: true, department: true, role: true })
    if (Object.keys(nextErrors).length > 0) return
    onSubmit({
      name: draft.name.trim(),
      email: draft.email.trim(),
      department: draft.department,
      role: draft.role.trim(),
    })
  }

  const showError = (key: keyof FieldErrors) => touched[key] && errors[key]

  return (
    <form noValidate onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-ink">
          Full name
        </label>
        <input
          id="name"
          type="text"
          value={draft.name}
          onChange={(e) => field('name', e.target.value)}
          onBlur={() => handleBlur('name')}
          placeholder="Jane Whitfield"
          className={`w-full rounded-sm2 border bg-paper-raised px-3.5 py-2.5 text-ink outline-none transition placeholder:text-muted/60 focus:ring-2 focus:ring-brass/30 ${
            showError('name') ? 'border-brick' : 'border-line focus:border-brass'
          }`}
        />
        {showError('name') && (
          <p className="mt-1.5 text-xs text-brick">{errors.name}</p>
        )}
      </div>

      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-ink">
          Email address
        </label>
        <input
          id="email"
          type="email"
          value={draft.email}
          onChange={(e) => field('email', e.target.value)}
          onBlur={() => handleBlur('email')}
          placeholder="jane@company.com"
          className={`w-full rounded-sm2 border bg-paper-raised px-3.5 py-2.5 text-ink outline-none transition placeholder:text-muted/60 focus:ring-2 focus:ring-brass/30 ${
            showError('email') ? 'border-brick' : 'border-line focus:border-brass'
          }`}
        />
        {showError('email') && (
          <p className="mt-1.5 text-xs text-brick">{errors.email}</p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="department" className="mb-1.5 block text-sm font-medium text-ink">
            Department
          </label>
          <select
            id="department"
            value={draft.department}
            onChange={(e) => field('department', e.target.value)}
            onBlur={() => handleBlur('department')}
            className={`w-full rounded-sm2 border bg-paper-raised px-3.5 py-2.5 text-ink outline-none transition focus:ring-2 focus:ring-brass/30 ${
              showError('department') ? 'border-brick' : 'border-line focus:border-brass'
            }`}
          >
            <option value="">Select…</option>
            {DEPARTMENTS.map((dep) => (
              <option key={dep} value={dep}>
                {dep}
              </option>
            ))}
          </select>
          {showError('department') && (
            <p className="mt-1.5 text-xs text-brick">{errors.department}</p>
          )}
        </div>

        <div>
          <label htmlFor="role" className="mb-1.5 block text-sm font-medium text-ink">
            Role / title
          </label>
          <input
            id="role"
            type="text"
            value={draft.role}
            onChange={(e) => field('role', e.target.value)}
            onBlur={() => handleBlur('role')}
            placeholder="React Developer"
            className={`w-full rounded-sm2 border bg-paper-raised px-3.5 py-2.5 text-ink outline-none transition placeholder:text-muted/60 focus:ring-2 focus:ring-brass/30 ${
              showError('role') ? 'border-brick' : 'border-line focus:border-brass'
            }`}
          />
          {showError('role') && (
            <p className="mt-1.5 text-xs text-brick">{errors.role}</p>
          )}
        </div>
      </div>

      <div className="flex items-center justify-end gap-3 border-t border-line pt-5">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-sm2 px-4 py-2.5 text-sm font-medium text-muted transition hover:text-ink"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="rounded-sm2 bg-ink px-5 py-2.5 text-sm font-medium text-paper-raised shadow-card transition hover:bg-ink-light active:scale-[0.98]"
        >
          {initial ? 'Save changes' : 'Add employee'}
        </button>
      </div>
    </form>
  )
}
