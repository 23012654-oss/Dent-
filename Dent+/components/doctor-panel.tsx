"use client"

import { useState } from "react"
import { usePatients, PatientStatus } from "@/contexts/patients-context"
import { useDoctors } from "@/contexts/doctors-context"
import { ChevronDown, Save, User, Stethoscope, Forward } from "lucide-react"

export function DoctorPanel() {
  const { patients, updatePatientStatus, updateClinicalDetails, assignDoctor } = usePatients()
  const { doctors } = useDoctors()
  const [selectedPatient, setSelectedPatient] = useState<string | null>(null)
  const [editingDetails, setEditingDetails] = useState<string>("")
  const [selectedDoctor, setSelectedDoctor] = useState<string>("")

  const statusOptions: { value: PatientStatus; label: string; color: string }[] = [
    { value: "aguardando", label: "Aguardando", color: "bg-amber-500" },
    { value: "em_atendimento", label: "Em Atendimento", color: "bg-emerald-500" },
    { value: "pendente", label: "Pendente", color: "bg-orange-500" },
    { value: "retorno", label: "Retorno", color: "bg-orange-400" },
    { value: "concluido", label: "Concluído", color: "bg-emerald-600" },
  ]

  const handleSelectPatient = (patientId: string) => {
    const patient = patients.find((p) => p.id === patientId)
    setSelectedPatient(patientId)
    setEditingDetails(patient?.clinicalDetails || "")
    setSelectedDoctor(patient?.assignedDoctor || "")
  }

  const handleAssignDoctor = () => {
    if (selectedPatient && selectedDoctor) {
      assignDoctor(selectedPatient, selectedDoctor)
    }
  }

  const handleSaveDetails = () => {
    if (selectedPatient) {
      updateClinicalDetails(selectedPatient, editingDetails)
    }
  }

  const selectedPatientData = patients.find((p) => p.id === selectedPatient)

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">Painel do Médico</h1>
        <p className="text-muted-foreground">Gerencie o status e detalhes clínicos dos pacientes</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-card rounded-xl border border-border shadow-sm">
            <div className="p-4 border-b border-border">
              <h2 className="font-semibold text-foreground">Lista de Pacientes</h2>
            </div>
            <div className="divide-y divide-border">
              {patients.map((patient) => (
                <div
                  key={patient.id}
                  className={`p-4 flex flex-col sm:flex-row sm:items-center gap-4 cursor-pointer transition-colors ${
                    selectedPatient === patient.id ? "bg-primary/5" : "hover:bg-muted/50"
                  }`}
                  onClick={() => handleSelectPatient(patient.id)}
                >
                  <div className="flex items-center gap-3 flex-1">
                    <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                      <User className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{patient.fullName}</p>
                      <p className="text-sm text-muted-foreground">{patient.cpf}</p>
                    </div>
                  </div>

                  <div className="relative">
                    <select
                      value={patient.status}
                      onChange={(e) => {
                        e.stopPropagation()
                        updatePatientStatus(patient.id, e.target.value as PatientStatus)
                      }}
                      className="appearance-none pl-3 pr-8 py-2 rounded-lg border border-input bg-background text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {statusOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                  </div>

                  <StatusIndicator status={patient.status} />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-card rounded-xl border border-border shadow-sm sticky top-8">
            <div className="p-4 border-b border-border">
              <h2 className="font-semibold text-foreground">Detalhes Clínicos</h2>
            </div>
            {selectedPatientData ? (
              <div className="p-4 space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Paciente</p>
                  <p className="font-medium text-foreground">{selectedPatientData.fullName}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Status Atual</p>
                  <StatusBadge status={selectedPatientData.status} />
                </div>
                <div>
                  <label className="block text-sm text-muted-foreground mb-2">
                    <Forward className="w-4 h-4 inline mr-1" />
                    Encaminhar para Profissional
                  </label>
                  <div className="flex gap-2">
                    <select
                      value={selectedDoctor}
                      onChange={(e) => setSelectedDoctor(e.target.value)}
                      className="flex-1 px-3 py-2 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="">Selecionar profissional...</option>
                      {doctors.map((doctor) => (
                        <option key={doctor.id} value={doctor.id}>
                          {doctor.fullName} - {doctor.specialty}
                        </option>
                      ))}
                    </select>
                    <button
                      onClick={handleAssignDoctor}
                      disabled={!selectedDoctor}
                      className="px-3 py-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      title="Encaminhar"
                    >
                      <Stethoscope className="w-4 h-4" />
                    </button>
                  </div>
                  {selectedPatientData.assignedDoctor && (
                    <p className="text-xs text-emerald-600 mt-1.5 flex items-center gap-1">
                      <Stethoscope className="w-3 h-3" />
                      Encaminhado para: {doctors.find(d => d.id === selectedPatientData.assignedDoctor)?.fullName || "Profissional"}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm text-muted-foreground mb-2">
                    Observações e Procedimentos
                  </label>
                  <textarea
                    value={editingDetails}
                    onChange={(e) => setEditingDetails(e.target.value)}
                    rows={6}
                    className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                    placeholder="Descreva os procedimentos realizados, observações clínicas, etc."
                  />
                </div>
                <button
                  onClick={handleSaveDetails}
                  className="w-full inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-4 py-2.5 rounded-lg font-medium hover:opacity-90 transition-opacity"
                >
                  <Save className="w-4 h-4" />
                  Salvar Detalhes
                </button>
              </div>
            ) : (
              <div className="p-8 text-center text-muted-foreground">
                <User className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>Selecione um paciente para ver e editar os detalhes clínicos</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function StatusIndicator({ status }: { status: PatientStatus }) {
  const colors: Record<PatientStatus, string> = {
    aguardando: "bg-amber-500",
    em_atendimento: "bg-emerald-500",
    pendente: "bg-orange-500",
    retorno: "bg-orange-400",
    concluido: "bg-emerald-600",
  }

  return (
    <div className={`w-3 h-3 rounded-full ${colors[status]}`} />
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
