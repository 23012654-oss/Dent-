"use client"

import { createContext, useContext, useState, ReactNode } from "react"

export interface Doctor {
  id: string
  fullName: string
  cro: string
  specialty: string
  email: string
  username: string
  createdAt: Date
}

interface DoctorsContextType {
  doctors: Doctor[]
  addDoctor: (doctor: Omit<Doctor, "id" | "createdAt" | "username">) => Doctor
  removeDoctor: (id: string) => void
  getTotalDoctors: () => number
}

const DoctorsContext = createContext<DoctorsContextType | undefined>(undefined)

const INITIAL_DOCTORS: Doctor[] = [
  {
    id: "1",
    fullName: "Dr. Carlos Silva",
    cro: "12345-SP",
    specialty: "Ortodontia",
    email: "carlos.silva@dentplus.com",
    username: "medico",
    createdAt: new Date("2024-01-15"),
  },
]

export function DoctorsProvider({ children }: { children: ReactNode }) {
  const [doctors, setDoctors] = useState<Doctor[]>(INITIAL_DOCTORS)

  const generateUsername = (fullName: string): string => {
    const nameParts = fullName.toLowerCase().split(" ")
    const baseUsername = nameParts[0] + (nameParts[1] ? "." + nameParts[1].charAt(0) : "")
    const existingCount = doctors.filter(d => d.username.startsWith(baseUsername)).length
    return existingCount > 0 ? `${baseUsername}${existingCount + 1}` : baseUsername
  }

  const addDoctor = (doctorData: Omit<Doctor, "id" | "createdAt" | "username">): Doctor => {
    const newDoctor: Doctor = {
      ...doctorData,
      id: Date.now().toString(),
      username: generateUsername(doctorData.fullName),
      createdAt: new Date(),
    }
    setDoctors((prev) => [...prev, newDoctor])
    return newDoctor
  }

  const removeDoctor = (id: string) => {
    setDoctors((prev) => prev.filter((d) => d.id !== id))
  }

  const getTotalDoctors = () => doctors.length

  return (
    <DoctorsContext.Provider
      value={{
        doctors,
        addDoctor,
        removeDoctor,
        getTotalDoctors,
      }}
    >
      {children}
    </DoctorsContext.Provider>
  )
}

export function useDoctors() {
  const context = useContext(DoctorsContext)
  if (context === undefined) {
    throw new Error("useDoctors must be used within a DoctorsProvider")
  }
  return context
}
