"use client"

import { createContext, useContext, useState, ReactNode } from "react"

export type PatientStatus = "aguardando" | "em_atendimento" | "pendente" | "retorno" | "concluido"

export interface Patient {
  id: string
  fullName: string
  cpf: string
  rg: string
  birthDate: string
  status: PatientStatus
  clinicalDetails: string
  assignedDoctor?: string
  createdAt: Date
}

interface PatientsContextType {
  patients: Patient[]
  addPatient: (patient: Omit<Patient, "id" | "status" | "clinicalDetails" | "createdAt" | "assignedDoctor">) => void
  updatePatientStatus: (id: string, status: PatientStatus) => void
  updateClinicalDetails: (id: string, details: string) => void
  assignDoctor: (id: string, doctorId: string) => void
  searchPatients: (query: string) => Patient[]
}

const PatientsContext = createContext<PatientsContextType | undefined>(undefined)

const INITIAL_PATIENTS: Patient[] = [
  {
    id: "1",
    fullName: "Maria Silva Santos",
    cpf: "123.456.789-00",
    rg: "12.345.678-9",
    birthDate: "1985-03-15",
    status: "aguardando",
    clinicalDetails: "",
    createdAt: new Date("2024-01-10"),
  },
  {
    id: "2",
    fullName: "João Pedro Oliveira",
    cpf: "987.654.321-00",
    rg: "98.765.432-1",
    birthDate: "1990-07-22",
    status: "em_atendimento",
    clinicalDetails: "Limpeza em andamento",
    createdAt: new Date("2024-01-12"),
  },
  {
    id: "3",
    fullName: "Ana Carolina Lima",
    cpf: "456.789.123-00",
    rg: "45.678.912-3",
    birthDate: "1978-11-08",
    status: "pendente",
    clinicalDetails: "Aguardando exame de raio-x",
    createdAt: new Date("2024-01-15"),
  },
  {
    id: "4",
    fullName: "Carlos Eduardo Souza",
    cpf: "321.654.987-00",
    rg: "32.165.498-7",
    birthDate: "2000-05-30",
    status: "retorno",
    clinicalDetails: "Retorno para avaliação pós-tratamento",
    createdAt: new Date("2024-01-18"),
  },
]

export function PatientsProvider({ children }: { children: ReactNode }) {
  const [patients, setPatients] = useState<Patient[]>(INITIAL_PATIENTS)

  const addPatient = (patientData: Omit<Patient, "id" | "status" | "clinicalDetails" | "createdAt" | "assignedDoctor">) => {
    const newPatient: Patient = {
      ...patientData,
      id: Date.now().toString(),
      status: "aguardando",
      clinicalDetails: "",
      createdAt: new Date(),
    }
    setPatients((prev) => [newPatient, ...prev])
  }

  const updatePatientStatus = (id: string, status: PatientStatus) => {
    setPatients((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status } : p))
    )
  }

  const updateClinicalDetails = (id: string, details: string) => {
    setPatients((prev) =>
      prev.map((p) => (p.id === id ? { ...p, clinicalDetails: details } : p))
    )
  }

  const assignDoctor = (id: string, doctorId: string) => {
    setPatients((prev) =>
      prev.map((p) => (p.id === id ? { ...p, assignedDoctor: doctorId } : p))
    )
  }

  const searchPatients = (query: string) => {
    if (!query) return patients
    const lowerQuery = query.toLowerCase()
    return patients.filter(
      (p) =>
        p.fullName.toLowerCase().includes(lowerQuery) ||
        p.cpf.includes(query) ||
        p.rg.includes(query)
    )
  }

  return (
    <PatientsContext.Provider
      value={{
        patients,
        addPatient,
        updatePatientStatus,
        updateClinicalDetails,
        assignDoctor,
        searchPatients,
      }}
    >
      {children}
    </PatientsContext.Provider>
  )
}

export function usePatients() {
  const context = useContext(PatientsContext)
  if (context === undefined) {
    throw new Error("usePatients must be used within a PatientsProvider")
  }
  return context
}
