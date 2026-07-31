export interface Employee {
  id: string
  name: string
  email: string
  department: string
  role: string
}

export type EmployeeDraft = Omit<Employee, 'id'>

export const DEPARTMENTS = [
  'Development',
  'Design',
  'Marketing',
  'Sales',
  'Human Resources',
  'Finance',
  'Operations',
] as const

export interface FieldErrors {
  name?: string
  email?: string
  department?: string
  role?: string
}

export interface ToastMessage {
  id: string
  type: 'success' | 'error'
  text: string
}
