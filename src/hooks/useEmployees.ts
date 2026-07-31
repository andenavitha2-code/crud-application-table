import { useCallback, useEffect, useState } from 'react'
import type { Employee, EmployeeDraft } from '../types'

const STORAGE_KEY = 'roster:employees'

const SEED_DATA: Employee[] = [
  {
    id: 'emp-001',
    name: 'John Doe',
    email: 'john@example.com',
    department: 'Development',
    role: 'React Developer',
  },
  {
    id: 'emp-002',
    name: 'Amara Okafor',
    email: 'amara@example.com',
    department: 'Design',
    role: 'Product Designer',
  },
  {
    id: 'emp-003',
    name: 'Liam Chen',
    email: 'liam@example.com',
    department: 'Marketing',
    role: 'Growth Lead',
  },
]

function loadInitial(): Employee[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return SEED_DATA
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed)) return parsed as Employee[]
    return SEED_DATA
  } catch {
    return SEED_DATA
  }
}

function makeId(): string {
  return `emp-${Math.random().toString(36).slice(2, 9)}`
}

export function useEmployees() {
  const [employees, setEmployees] = useState<Employee[]>(loadInitial)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(employees))
    } catch {
      // localStorage unavailable (e.g. private browsing quota) — state still works in-memory
    }
  }, [employees])

  const addEmployee = useCallback((draft: EmployeeDraft) => {
    const employee: Employee = { id: makeId(), ...draft }
    setEmployees((prev) => [employee, ...prev])
    return employee
  }, [])

  const updateEmployee = useCallback((id: string, draft: EmployeeDraft) => {
    setEmployees((prev) =>
      prev.map((emp) => (emp.id === id ? { id, ...draft } : emp)),
    )
  }, [])

  const deleteEmployee = useCallback((id: string) => {
    setEmployees((prev) => prev.filter((emp) => emp.id !== id))
  }, [])

  const emailExists = useCallback(
    (email: string, excludeId?: string) =>
      employees.some(
        (emp) =>
          emp.email.toLowerCase() === email.toLowerCase() && emp.id !== excludeId,
      ),
    [employees],
  )

  return { employees, addEmployee, updateEmployee, deleteEmployee, emailExists }
}
