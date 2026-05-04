"use client"

import { useState } from "react"
import { useDoctors, Doctor } from "@/contexts/doctors-context"
import { Stethoscope, Trash2, Search, Mail, User, Award, CheckCircle, X, Plus } from "lucide-react"

const SPECIALTIES = [
  "Clinico Geral",
  "Ortodontia",
  "Endodontia",
  "Periodontia",
  "Implantodontia",
  "Odontopediatria",
  "Cirurgia Bucomaxilofacial",
  "Protese Dentaria",
  "Radiologia Odontologica",
  "Estetica Dental",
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

export function ClinicalStaff() {
  const { doctors, addDoctor, removeDoctor } = useDoctors()
  const [isAdding, setIsAdding] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [toast, setToast] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    fullName: "",
    cro: "",
    specialty: "",
    email: "",
  })

  const filteredDoctors = doctors.filter((doctor) => {
    const search = searchTerm.toLowerCase()
    return (
      doctor.fullName.toLowerCase().includes(search) ||
      doctor.cro.toLowerCase().includes(search) ||
      doctor.specialty.toLowerCase().includes(search)
    )
  })

  const showToast = (message: string) => {
    setToast(message)
    setTimeout(() => setToast(null), 4000)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.fullName || !formData.cro || !formData.specialty || !formData.email) {
      return
    }

    const newDoctor = addDoctor({
      fullName: formData.fullName,
      cro: formData.cro,
      specialty: formData.specialty,
      email: formData.email,
    })

    showToast(`Dr(a). ${newDoctor.fullName} cadastrado(a) no Corpo Clinico!`)
    setFormData({ fullName: "", cro: "", specialty: "", email: "" })
    setIsAdding(false)
  }

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Tem certeza que deseja remover ${name} do Corpo Clinico?`)) {
      removeDoctor(id)
      showToast(`${name} foi removido(a) do Corpo Clinico.`)
    }
  }

  return (
    <div className="p-8">
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}

      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 rounded-lg bg-primary/10">
            <Stethoscope className="w-6 h-6 text-primary" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">Corpo Clinico</h1>
        </div>
        <p className="text-muted-foreground">Gerencie os profissionais de saude e dentistas da clinica</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Form Section */}
        <div className="xl:col-span-1">
          <div className="bg-card rounded-xl border border-border shadow-sm">
            <div className="p-6 border-b border-border">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-foreground">Cadastrar Profissional</h2>
                <button
                  onClick={() => setIsAdding(!isAdding)}
                  className={`p-2 rounded-lg transition-colors ${
                    isAdding 
                      ? "bg-muted text-muted-foreground" 
                      : "bg-primary text-primary-foreground hover:bg-primary/90"
                  }`}
                >
                  <Plus className="w-5 h-5" />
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
                    placeholder="Dr. Joao Silva"
                    className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    <Award className="w-4 h-4 inline mr-2" />
                    CRO (Registro Profissional)
                  </label>
                  <input
                    type="text"
                    value={formData.cro}
                    onChange={(e) => setFormData({ ...formData, cro: e.target.value.toUpperCase() })}
                    placeholder="12345-SP"
                    className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    required
                  />
                  <p className="text-xs text-muted-foreground mt-1">Formato: XXXXX-UF</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    <Stethoscope className="w-4 h-4 inline mr-2" />
                    Especialidade
                  </label>
                  <select
                    value={formData.specialty}
                    onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    required
                  >
                    <option value="">Selecione uma especialidade</option>
                    {SPECIALTIES.map((specialty) => (
                      <option key={specialty} value={specialty}>
                        {specialty}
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
                    placeholder="dr.joao@dentplus.com"
                    className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    required
                  />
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
                <div className="text-center py-4">
                  <Stethoscope className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-50" />
                  <p className="text-sm text-muted-foreground">
                    Clique no botao acima para adicionar um novo profissional ao Corpo Clinico.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Info Card */}
          <div className="mt-4 bg-primary/5 border border-primary/20 rounded-xl p-4">
            <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
              <Award className="w-4 h-4 text-primary" />
              Sobre o CRO
            </h3>
            <p className="text-sm text-muted-foreground">
              O CRO (Conselho Regional de Odontologia) e o registro obrigatorio para todos os cirurgioes-dentistas 
              exercerem a profissao legalmente no Brasil.
            </p>
          </div>
        </div>

        {/* Doctors List */}
        <div className="xl:col-span-2">
          <div className="bg-card rounded-xl border border-border shadow-sm">
            <div className="p-6 border-b border-border">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <h2 className="text-lg font-semibold text-foreground">Profissionais Cadastrados</h2>
                  <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                    {doctors.length}
                  </span>
                </div>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Buscar por nome, CRO ou especialidade..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full sm:w-72 pl-10 pr-4 py-2 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted/50">
                    <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      Profissional
                    </th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      CRO
                    </th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      Especialidade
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
                  {filteredDoctors.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-6 py-12 text-center">
                        <Stethoscope className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                        <p className="text-muted-foreground">
                          {searchTerm ? "Nenhum profissional encontrado" : "Nenhum profissional cadastrado"}
                        </p>
                      </td>
                    </tr>
                  ) : (
                    filteredDoctors.map((doctor) => (
                      <tr key={doctor.id} className="hover:bg-muted/30 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                              <Stethoscope className="w-5 h-5 text-emerald-600" />
                            </div>
                            <div>
                              <p className="font-medium text-foreground">{doctor.fullName}</p>
                              <p className="text-xs text-muted-foreground">{doctor.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-50 text-amber-700 text-sm font-medium">
                            <Award className="w-3.5 h-3.5" />
                            {doctor.cro}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm text-foreground">{doctor.specialty}</span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm text-primary font-medium">{doctor.username}</span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button
                            onClick={() => handleDelete(doctor.id, doctor.fullName)}
                            className="p-2 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                            title="Remover profissional"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))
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
