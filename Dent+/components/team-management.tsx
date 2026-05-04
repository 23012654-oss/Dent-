"use client"

import { useState } from "react"
import { useEmployees, EmployeeRole } from "@/contexts/employees-context"
import { UserPlus, Trash2, Search, Mail, User, Hash, Shield, Eye, EyeOff, CheckCircle, X } from "lucide-react"

const ROLES: { value: EmployeeRole; label: string }[] = [
  { value: "admin", label: "Administrador" },
  { value: "atendente", label: "Atendente" },
]

function Toast({ message, onClose }: { message: string; onClose: () => void }) {
  return (
    <div className="fixed top-4 right-4 z-50 animate-in slide-in-from-top-2 fade-in duration-300">
      <div className="flex items-center gap-3 px-4 py-3 bg-emerald-600 text-white rounded-lg shadow-lg">
        <CheckCircle className="w-5 h-5 flex-shrink-0" />
        <p className="font-medium">{message}</p>
        <button onClick={onClose} className="p-1 hover:bg-emerald-700 rounded transition-colors">
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}

export function TeamManagement() {
  const { employees, addEmployee, removeEmployee } = useEmployees()
  const [isAdding, setIsAdding] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    fullName: "",
    cpf: "",
    employeeNumber: "",
    role: "" as EmployeeRole | "",
    email: "",
    password: "",
  })

  const activeEmployees = employees.filter((e) => e.active)

  const filteredEmployees = activeEmployees.filter((employee) => {
    const search = searchTerm.toLowerCase()
    return (
      employee.fullName.toLowerCase().includes(search) ||
      employee.employeeNumber.toLowerCase().includes(search)
    )
  })

  const formatCPFInput = (value: string) => {
    const cleaned = value.replace(/\D/g, "").slice(0, 11)
    let formatted = cleaned
    if (cleaned.length > 3) formatted = cleaned.slice(0, 3) + "." + cleaned.slice(3)
    if (cleaned.length > 6) formatted = formatted.slice(0, 7) + "." + cleaned.slice(6)
    if (cleaned.length > 9) formatted = formatted.slice(0, 11) + "-" + cleaned.slice(9)
    return formatted
  }

  const showToast = (message: string) => {
    setToast(message)
    setTimeout(() => setToast(null), 4000)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.fullName || !formData.cpf || !formData.employeeNumber || !formData.role || !formData.email || !formData.password) {
      return
    }

    const newEmployee = addEmployee({
      fullName: formData.fullName,
      cpf: formData.cpf,
      employeeNumber: formData.employeeNumber,
      role: formData.role as EmployeeRole,
      email: formData.email,
      password: formData.password,
    })

    showToast(`${newEmployee.fullName} cadastrado com sucesso!`)
    setFormData({ fullName: "", cpf: "", employeeNumber: "", role: "", email: "", password: "" })
    setIsAdding(false)
  }

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Tem certeza que deseja remover ${name}?`)) {
      removeEmployee(id)
      showToast(`${name} foi removido da equipe.`)
    }
  }

  const getRoleBadge = (role: EmployeeRole) => {
    const config: Record<EmployeeRole, { label: string; className: string }> = {
      admin: { label: "Administrador", className: "bg-purple-100 text-purple-700" },
      atendente: { label: "Atendente", className: "bg-blue-100 text-blue-700" },
    }
    return config[role]
  }

  return (
    <div className="p-8">
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}

      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 rounded-lg bg-primary/10">
            <UserPlus className="w-6 h-6 text-primary" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">Gestao de Equipe</h1>
        </div>
        <p className="text-muted-foreground">Cadastre e gerencie administradores e atendentes da clinica</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Form Section */}
        <div className="xl:col-span-1">
          <div className="bg-card rounded-xl border border-border shadow-sm">
            <div className="p-6 border-b border-border">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-foreground">Cadastrar Novo Colaborador</h2>
                <button
                  onClick={() => setIsAdding(!isAdding)}
                  className={`p-2 rounded-lg transition-colors ${
                    isAdding 
                      ? "bg-muted text-muted-foreground" 
                      : "bg-primary text-primary-foreground hover:bg-primary/90"
                  }`}
                >
                  <UserPlus className="w-5 h-5" />
                </button>
              </div>
            </div>

            {isAdding && (
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    <User className="w-4 h-4 inline mr-2" />
                    Nome Completo
                  </label>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="Maria da Silva"
                    className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    <Hash className="w-4 h-4 inline mr-2" />
                    CPF
                  </label>
                  <input
                    type="text"
                    value={formData.cpf}
                    onChange={(e) => setFormData({ ...formData, cpf: formatCPFInput(e.target.value) })}
                    placeholder="000.000.000-00"
                    className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    <Hash className="w-4 h-4 inline mr-2" />
                    Numero do Funcionario
                  </label>
                  <input
                    type="text"
                    value={formData.employeeNumber}
                    onChange={(e) => setFormData({ ...formData, employeeNumber: e.target.value })}
                    placeholder="0001"
                    className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    <Shield className="w-4 h-4 inline mr-2" />
                    Funcao
                  </label>
                  <select
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value as EmployeeRole })}
                    className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    required
                  >
                    <option value="">Selecione uma funcao</option>
                    {ROLES.map((role) => (
                      <option key={role.value} value={role.value}>
                        {role.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    <Mail className="w-4 h-4 inline mr-2" />
                    E-mail
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="colaborador@dentplus.com"
                    className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Senha
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      placeholder="Digite a senha"
                      className="w-full px-4 py-2.5 pr-12 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsAdding(false)}
                    className="flex-1 px-4 py-2.5 rounded-lg border border-border text-foreground hover:bg-muted transition-colors"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2.5 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-medium"
                  >
                    Cadastrar
                  </button>
                </div>
              </form>
            )}

            {!isAdding && (
              <div className="p-6">
                <p className="text-sm text-muted-foreground text-center">
                  Clique no botao acima para adicionar um novo colaborador a equipe.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Employees List */}
        <div className="xl:col-span-2">
          <div className="bg-card rounded-xl border border-border shadow-sm">
            <div className="p-6 border-b border-border">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <h2 className="text-lg font-semibold text-foreground">Colaboradores Ativos</h2>
                  <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                    {activeEmployees.length}
                  </span>
                </div>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Buscar por nome ou numero..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full sm:w-64 pl-10 pr-4 py-2 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted/50">
                    <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      Colaborador
                    </th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      Numero
                    </th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      CPF
                    </th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      Funcao
                    </th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      Login
                    </th>
                    <th className="text-right px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      Acoes
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredEmployees.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-6 py-12 text-center">
                        <User className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                        <p className="text-muted-foreground">
                          {searchTerm ? "Nenhum colaborador encontrado" : "Nenhum colaborador cadastrado"}
                        </p>
                      </td>
                    </tr>
                  ) : (
                    filteredEmployees.map((employee) => {
                      const roleBadge = getRoleBadge(employee.role)
                      return (
                        <tr key={employee.id} className="hover:bg-muted/30 transition-colors">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                                <span className="text-sm font-semibold text-primary">
                                  {employee.fullName.charAt(0).toUpperCase()}
                                </span>
                              </div>
                              <div>
                                <p className="font-medium text-foreground">{employee.fullName}</p>
                                <p className="text-xs text-muted-foreground">{employee.email}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span className="text-sm text-foreground font-mono">#{employee.employeeNumber}</span>
                          </td>
                          <td className="px-6 py-4">
                            <span className="text-sm text-muted-foreground">{employee.cpf}</span>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${roleBadge.className}`}>
                              {roleBadge.label}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <span className="text-sm text-primary font-medium">{employee.username}</span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <button
                              onClick={() => handleDelete(employee.id, employee.fullName)}
                              className="p-2 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                              title="Remover colaborador"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      )
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
