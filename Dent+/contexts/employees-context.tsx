"use client"

import { createContext, useContext, useState, ReactNode } from "react"

export type EmployeeRole = "admin" | "atendente"

export interface Employee {
  id: string
  fullName: string
  cpf: string
  employeeNumber: string
  role: EmployeeRole
  email: string
  password: string
  username: string
  createdAt: Date
  active: boolean
}

interface EmployeesContextType {
  employees: Employee[]
  addEmployee: (employee: Omit<Employee, "id" | "createdAt" | "username" | "active">) => Employee
  removeEmployee: (id: string) => void
  toggleEmployeeStatus: (id: string) => void
  getActiveEmployees: () => Employee[]
  getTotalEmployees: () => number
}

const EmployeesContext = createContext<EmployeesContextType | undefined>(undefined)

const INITIAL_EMPLOYEES: Employee[] = [
  {
    id: "1",
    fullName: "Administrador",
    cpf: "000.000.000-00",
    employeeNumber: "0001",
    role: "admin",
    email: "admin@dentplus.com",
    password: "123456",
    username: "adm",
    createdAt: new Date("2024-01-01"),
    active: true,
  },
  {
    id: "2",
    fullName: "Maria Atendente",
    cpf: "111.111.111-11",
    employeeNumber: "0002",
    role: "atendente",
    email: "maria@dentplus.com",
    password: "123456",
    username: "funcionario",
    createdAt: new Date("2024-01-10"),
    active: true,
  },
  ]

export function EmployeesProvider({ children }: { children: ReactNode }) {
  const [employees, setEmployees] = useState<Employee[]>(INITIAL_EMPLOYEES)

  const generateUsername = (fullName: string): string => {
    const nameParts = fullName.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").split(" ")
    const baseUsername = nameParts[0] + (nameParts[1] ? "." + nameParts[1].charAt(0) : "")
    const existingCount = employees.filter(e => e.username.startsWith(baseUsername)).length
    return existingCount > 0 ? `${baseUsername}${existingCount + 1}` : baseUsername
  }

  const formatCPF = (cpf: string): string => {
    const cleaned = cpf.replace(/\D/g, "")
    return cleaned.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4")
  }

  const addEmployee = (employeeData: Omit<Employee, "id" | "createdAt" | "username" | "active">): Employee => {
    const newEmployee: Employee = {
      ...employeeData,
      cpf: formatCPF(employeeData.cpf),
      id: Date.now().toString(),
      username: generateUsername(employeeData.fullName),
      createdAt: new Date(),
      active: true,
    }
    setEmployees((prev) => [...prev, newEmployee])
    return newEmployee
  }

  const removeEmployee = (id: string) => {
    setEmployees((prev) => prev.filter((e) => e.id !== id))
  }

  const toggleEmployeeStatus = (id: string) => {
    setEmployees((prev) =>
      prev.map((e) => (e.id === id ? { ...e, active: !e.active } : e))
    )
  }

  const getActiveEmployees = () => employees.filter((e) => e.active)
  const getTotalEmployees = () => employees.length

  return (
    <EmployeesContext.Provider
      value={{
        employees,
        addEmployee,
        removeEmployee,
        toggleEmployeeStatus,
        getActiveEmployees,
        getTotalEmployees,
      }}
    >
      {children}
    </EmployeesContext.Provider>
  )
}

export function useEmployees() {
  const context = useContext(EmployeesContext)
  if (context === undefined) {
    throw new Error("useEmployees must be used within an EmployeesProvider")
  }
  return context
}
