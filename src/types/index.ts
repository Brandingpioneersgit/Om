export interface Employee {
  id: string
  first_name: string
  last_name: string
  email: string
  phone: string
  department_id: string
  role_id: string
  created_at: string
  updated_at: string
}

export interface Department {
  id: string
  name: string
  description?: string
  created_at: string
}

export interface Role {
  id: string
  name: string
  permissions: string[]
  created_at: string
}

export interface Client {
  id: string
  name: string
  email: string
  phone: string
  company: string
  industry?: string
  created_at: string
  updated_at: string
}

export interface Project {
  id: string
  name: string
  client_id: string
  description?: string
  status: 'active' | 'completed' | 'on-hold' | 'cancelled'
  start_date: string
  end_date?: string
  budget?: number
  created_at: string
  updated_at: string
}

export interface Lead {
  id: string
  name: string
  email: string
  phone: string
  company?: string
  status: 'new' | 'contacted' | 'qualified' | 'proposal' | 'negotiation' | 'closed-won' | 'closed-lost'
  source?: string
  value?: number
  created_at: string
  updated_at: string
}

export interface MonthlyReport {
  id: string
  employee_id: string
  month: number
  year: number
  submissions: MonthlyReportEntry[]
  status: 'draft' | 'submitted' | 'approved'
  created_at: string
  updated_at: string
}

export interface MonthlyReportEntry {
  id: string
  report_id: string
  metric: string
  value: string | number
  proof_url?: string
  created_at: string
}