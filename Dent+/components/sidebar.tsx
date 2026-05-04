"use client"

import { useAuth } from "@/contexts/auth-context"
import { Users, Stethoscope, FileText, LayoutDashboard, LogOut, UserCog, HeartPulse } from "lucide-react"

interface SidebarProps {
  currentPage: string
  onNavigate: (page: string) => void
}

export function Sidebar({ currentPage, onNavigate }: SidebarProps) {
  const { user, logout } = useAuth()

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, roles: ["admin", "employee", "medico"] },
    { id: "patients", label: "Pacientes", icon: Users, roles: ["admin", "employee"] },
    { id: "doctor", label: "Painel do Médico", icon: Stethoscope, roles: ["admin", "medico"] },
    { id: "budgets", label: "Orçamentos", icon: FileText, roles: ["admin", "employee", "medico"] },
    { id: "team", label: "Gestão de Equipe", icon: UserCog, roles: ["admin"] },
    { id: "clinical", label: "Corpo Clínico", icon: HeartPulse, roles: ["admin"] },
  ]

  const filteredNavItems = navItems.filter((item) =>
    item.roles.includes(user?.role || "")
  )

  return (
    <aside className="w-64 bg-sidebar text-sidebar-foreground flex flex-col min-h-screen">
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-4USYO9E8Veir33TS04lU62ZkOtPKTa.png"
            alt="Dent+ Logo"
            className="h-10 brightness-0 invert"
          />
        </div>
      </div>

      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {filteredNavItems.map((item) => {
            const Icon = item.icon
            const isActive = currentPage === item.id
            return (
              <li key={item.id}>
                <button
                  onClick={() => onNavigate(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? "bg-sidebar-primary text-sidebar-primary-foreground"
                      : "hover:bg-sidebar-accent text-sidebar-foreground"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-sidebar-border">
        <div className="flex items-center gap-3 px-4 py-2 mb-3">
          <div className="w-10 h-10 rounded-full bg-sidebar-accent flex items-center justify-center">
            <span className="text-sm font-semibold text-sidebar-accent-foreground">
              {user?.name?.charAt(0).toUpperCase()}
            </span>
          </div>
          <div>
            <p className="text-sm font-medium">{user?.name}</p>
            <p className="text-xs text-sidebar-foreground/70">
              {user?.role === "admin" ? "Administrador" : user?.role === "medico" ? "Médico" : "Funcionário"}
            </p>
          </div>
        </div>
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Sair</span>
        </button>
      </div>
    </aside>
  )
}
