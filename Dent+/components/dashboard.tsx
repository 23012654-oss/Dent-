"use client"

import { usePatients } from "@/contexts/patients-context"
import { useEmployees } from "@/contexts/employees-context"
import { useAuth } from "@/contexts/auth-context"
import { Users, Clock, CheckCircle, AlertCircle, UserCog, UserCheck } from "lucide-react"

export function Dashboard() {
  const { patients } = usePatients()
  const { getTotalEmployees, getActiveEmployees } = useEmployees()
  const { user } = useAuth()

  const isAdmin = user?.role === "admin"
  const completedToday = patients.filter((p) => p.status === "concluido").length

  const baseStats = [
    {
      label: "Total de Pacientes",
      value: patients.length,
      icon: Users,
      color: "bg-primary/10 text-primary",
    },
    {
      label: "Aguardando",
      value: patients.filter((p) => p.status === "aguardando").length,
      icon: Clock,
      color: "bg-amber-100 text-amber-600",
    },
    {
      label: "Em Atendimento",
      value: patients.filter((p) => p.status === "em_atendimento").length,
      icon: CheckCircle,
      color: "bg-emerald-100 text-emerald-600",
    },
    {
      label: "Pendentes",
      value: patients.filter((p) => p.status === "pendente").length,
      icon: AlertCircle,
      color: "bg-orange-100 text-orange-600",
    },
  ]

  const adminStats = [
    {
      label: "Colaboradores Ativos",
      value: getActiveEmployees().length,
      icon: UserCog,
      color: "bg-blue-100 text-blue-600",
    },
    {
      label: "Concluidos Hoje",
      value: completedToday,
      icon: UserCheck,
      color: "bg-emerald-100 text-emerald-600",
    },
  ]

  const stats = isAdmin ? [...baseStats, ...adminStats] : baseStats

  const recentPatients = patients.slice(0, 5)

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">Visão geral do sistema</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div
              key={stat.label}
              className="bg-card rounded-xl p-6 border border-border shadow-sm"
            >
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-lg ${stat.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="bg-card rounded-xl border border-border shadow-sm">
        <div className="p-6 border-b border-border">
          <h2 className="text-lg font-semibold text-foreground">Pacientes Recentes</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="px-6 py-4 text-left text-sm font-medium text-muted-foreground">
                  Nome
                </th>
                <th className="px-6 py-4 text-left text-sm font-medium text-muted-foreground">
                  CPF
                </th>
                <th className="px-6 py-4 text-left text-sm font-medium text-muted-foreground">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {recentPatients.map((patient) => (
                <tr key={patient.id} className="border-b border-border last:border-0">
                  <td className="px-6 py-4 text-sm text-foreground font-medium">
                    {patient.fullName}
                  </td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">
                    {patient.cpf}
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={patient.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function StatusBadge({ status }: { status: string }) {
  const statusConfig: Record<string, { label: string; className: string }> = {
    aguardando: { label: "Aguardando", className: "bg-amber-100 text-amber-700" },
    em_atendimento: { label: "Em Atendimento", className: "bg-emerald-100 text-emerald-700" },
    pendente: { label: "Pendente", className: "bg-orange-100 text-orange-700" },
    retorno: { label: "Retorno", className: "bg-orange-100 text-orange-600" },
    concluido: { label: "Concluído", className: "bg-emerald-100 text-emerald-700" },
  }

  const config = statusConfig[status] || { label: status, className: "bg-gray-100 text-gray-700" }

  return (
    <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${config.className}`}>
      {config.label}
    </span>
  )
}
