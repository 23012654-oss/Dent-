"use client"

import { useState, useEffect } from "react"
import { AuthProvider, useAuth } from "@/contexts/auth-context"
import { PatientsProvider } from "@/contexts/patients-context"
import { DoctorsProvider } from "@/contexts/doctors-context"
import { EmployeesProvider } from "@/contexts/employees-context"
import { LoginForm } from "@/components/login-form"
import { Sidebar } from "@/components/sidebar"
import { Dashboard } from "@/components/dashboard"
import { PatientsPage } from "@/components/patients-page"
import { DoctorPanel } from "@/components/doctor-panel"
import { BudgetsPage } from "@/components/budgets-page"
import { TeamManagement } from "@/components/team-management"
import { ClinicalStaff } from "@/components/clinical-staff"

function AppContent() {
  const { isAuthenticated, user } = useAuth()
  const [currentPage, setCurrentPage] = useState("")

  useEffect(() => {
    if (isAuthenticated && user) {
      if (user.role === "medico") {
        setCurrentPage("doctor")
      } else if (!currentPage) {
        setCurrentPage("dashboard")
      }
    }
  }, [isAuthenticated, user, currentPage])

  if (!isAuthenticated) {
    return <LoginForm />
  }

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <Dashboard />
      case "patients":
        return <PatientsPage />
      case "doctor":
        return <DoctorPanel />
      case "budgets":
        return <BudgetsPage />
      case "team":
        return <TeamManagement />
      case "clinical":
        return <ClinicalStaff />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="flex-1 bg-background overflow-auto">
        {renderPage()}
      </main>
    </div>
  )
}

export default function Home() {
  return (
    <AuthProvider>
      <EmployeesProvider>
        <DoctorsProvider>
          <PatientsProvider>
            <AppContent />
          </PatientsProvider>
        </DoctorsProvider>
      </EmployeesProvider>
    </AuthProvider>
  )
}
