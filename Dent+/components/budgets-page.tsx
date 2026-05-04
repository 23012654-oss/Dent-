"use client"

import { useState } from "react"
import { usePatients } from "@/contexts/patients-context"
import { Plus, Trash2, FileText, Printer, Check, X } from "lucide-react"

interface Procedure {
  id: string
  name: string
  price: number
}

const AVAILABLE_PROCEDURES: Procedure[] = [
  { id: "1", name: "Limpeza", price: 150 },
  { id: "2", name: "Obturação", price: 200 },
  { id: "3", name: "Extração", price: 300 },
  { id: "4", name: "Canal", price: 800 },
  { id: "5", name: "Clareamento", price: 500 },
  { id: "6", name: "Prótese Dentária", price: 1200 },
  { id: "7", name: "Implante", price: 2500 },
  { id: "8", name: "Aparelho Ortodôntico", price: 3000 },
  { id: "9", name: "Raio-X Panorâmico", price: 120 },
  { id: "10", name: "Consulta de Avaliação", price: 100 },
]

export function BudgetsPage() {
  const { patients } = usePatients()
  const [selectedPatient, setSelectedPatient] = useState("")
  const [selectedProcedures, setSelectedProcedures] = useState<Procedure[]>([])
  const [showPdfPreview, setShowPdfPreview] = useState(false)
  const [previewType, setPreviewType] = useState<"budget" | "report">("budget")
  const [showSuccess, setShowSuccess] = useState(false)

  const addProcedure = (procedureId: string) => {
    const procedure = AVAILABLE_PROCEDURES.find((p) => p.id === procedureId)
    if (procedure && !selectedProcedures.find((p) => p.id === procedure.id)) {
      setSelectedProcedures([...selectedProcedures, procedure])
    }
  }

  const removeProcedure = (procedureId: string) => {
    setSelectedProcedures(selectedProcedures.filter((p) => p.id !== procedureId))
  }

  const total = selectedProcedures.reduce((sum, p) => sum + p.price, 0)

  const handleGenerateReport = () => {
    setPreviewType("report")
    setShowPdfPreview(true)
  }

  const handlePrintBudget = () => {
    setPreviewType("budget")
    setShowPdfPreview(true)
  }

  const selectedPatientData = patients.find((p) => p.id === selectedPatient)

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">Orçamentos</h1>
        <p className="text-muted-foreground">Crie e gerencie orçamentos para os pacientes</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-card rounded-xl border border-border shadow-sm p-6">
            <h2 className="font-semibold text-foreground mb-4">Selecionar Paciente</h2>
            <select
              value={selectedPatient}
              onChange={(e) => setSelectedPatient(e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">Selecione um paciente</option>
              {patients.map((patient) => (
                <option key={patient.id} value={patient.id}>
                  {patient.fullName} - {patient.cpf}
                </option>
              ))}
            </select>
          </div>

          <div className="bg-card rounded-xl border border-border shadow-sm p-6">
            <h2 className="font-semibold text-foreground mb-4">Adicionar Procedimentos</h2>
            <div className="flex flex-wrap gap-2 mb-6">
              {AVAILABLE_PROCEDURES.map((procedure) => {
                const isSelected = selectedProcedures.find((p) => p.id === procedure.id)
                return (
                  <button
                    key={procedure.id}
                    onClick={() => addProcedure(procedure.id)}
                    disabled={!!isSelected}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isSelected
                        ? "bg-muted text-muted-foreground cursor-not-allowed"
                        : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                    }`}
                  >
                    <Plus className="w-4 h-4" />
                    {procedure.name}
                  </button>
                )
              })}
            </div>

            <h3 className="font-medium text-foreground mb-3">Procedimentos Selecionados</h3>
            {selectedProcedures.length === 0 ? (
              <p className="text-muted-foreground text-sm py-4">
                Nenhum procedimento selecionado
              </p>
            ) : (
              <div className="space-y-2">
                {selectedProcedures.map((procedure) => (
                  <div
                    key={procedure.id}
                    className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                  >
                    <span className="font-medium text-foreground">{procedure.name}</span>
                    <div className="flex items-center gap-4">
                      <span className="text-muted-foreground">
                        {formatCurrency(procedure.price)}
                      </span>
                      <button
                        onClick={() => removeProcedure(procedure.id)}
                        className="p-1.5 rounded-lg hover:bg-destructive/10 text-destructive transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-card rounded-xl border border-border shadow-sm sticky top-8">
            <div className="p-6 border-b border-border">
              <h2 className="font-semibold text-foreground">Resumo do Orçamento</h2>
            </div>
            <div className="p-6 space-y-4">
              {selectedPatientData && (
                <div>
                  <p className="text-sm text-muted-foreground">Paciente</p>
                  <p className="font-medium text-foreground">{selectedPatientData.fullName}</p>
                </div>
              )}

              <div>
                <p className="text-sm text-muted-foreground">Procedimentos</p>
                <p className="font-medium text-foreground">{selectedProcedures.length} item(s)</p>
              </div>

              <div className="pt-4 border-t border-border">
                <div className="flex items-center justify-between">
                  <p className="text-lg font-semibold text-foreground">Total</p>
                  <p className="text-2xl font-bold text-primary">{formatCurrency(total)}</p>
                </div>
              </div>

              <div className="pt-4 space-y-3">
                <button
                  onClick={handleGenerateReport}
                  disabled={!selectedPatient || selectedProcedures.length === 0}
                  className="w-full inline-flex items-center justify-center gap-2 bg-secondary text-secondary-foreground px-4 py-2.5 rounded-lg font-medium hover:bg-secondary/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <FileText className="w-4 h-4" />
                  Gerar Laudo
                </button>
                <button
                  onClick={handlePrintBudget}
                  disabled={!selectedPatient || selectedProcedures.length === 0}
                  className="w-full inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-4 py-2.5 rounded-lg font-medium hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Printer className="w-4 h-4" />
                  Imprimir Orçamento
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showPdfPreview && selectedPatientData && (
        <PdfPreviewModal
          type={previewType}
          patient={selectedPatientData}
          procedures={selectedProcedures}
          total={total}
          onClose={() => setShowPdfPreview(false)}
          onConfirm={() => {
            setShowPdfPreview(false)
            setShowSuccess(true)
            setTimeout(() => setShowSuccess(false), 3000)
          }}
        />
      )}

      {showSuccess && (
        <div className="fixed bottom-6 right-6 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 animate-in slide-in-from-bottom-4">
          <Check className="w-5 h-5" />
          Documento gerado com sucesso!
        </div>
      )}
    </div>
  )
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value)
}

interface PdfPreviewModalProps {
  type: "budget" | "report"
  patient: { fullName: string; cpf: string }
  procedures: Procedure[]
  total: number
  onClose: () => void
  onConfirm: () => void
}

function PdfPreviewModal({ type, patient, procedures, total, onClose, onConfirm }: PdfPreviewModalProps) {
  const title = type === "budget" ? "Orçamento Odontológico" : "Laudo Clínico"
  const today = new Date().toLocaleDateString("pt-BR")

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-auto">
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Visualização do Documento</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="p-8 bg-white">
          <div className="border-2 border-gray-200 rounded-lg p-8">
            <div className="text-center mb-8">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-Df9bxBa3KtkxSJBUNByuOhw8YP8KUI.png"
                alt="Dent+ Logo"
                className="h-16 mx-auto mb-4"
              />
              <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
              <p className="text-gray-500">Data: {today}</p>
            </div>

            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">Dados do Paciente</h3>
              <p className="text-gray-900"><strong>Nome:</strong> {patient.fullName}</p>
              <p className="text-gray-900"><strong>CPF:</strong> {patient.cpf}</p>
            </div>

            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">Procedimentos</h3>
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-2 text-gray-600">Procedimento</th>
                    <th className="text-right py-2 text-gray-600">Valor</th>
                  </tr>
                </thead>
                <tbody>
                  {procedures.map((p) => (
                    <tr key={p.id} className="border-b border-gray-100">
                      <td className="py-2 text-gray-900">{p.name}</td>
                      <td className="py-2 text-right text-gray-900">{formatCurrency(p.price)}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <td className="py-3 font-bold text-gray-900">Total</td>
                    <td className="py-3 text-right font-bold text-gray-900">{formatCurrency(total)}</td>
                  </tr>
                </tfoot>
              </table>
            </div>

            {type === "report" && (
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">Observações Clínicas</h3>
                <div className="border border-gray-200 rounded p-4 min-h-[100px] text-gray-500 italic">
                  Espaço reservado para observações do profissional.
                </div>
              </div>
            )}

            <div className="mt-12 pt-8 border-t border-gray-200 text-center">
              <div className="w-48 mx-auto border-t border-gray-400 pt-2">
                <p className="text-sm text-gray-600">Assinatura do Profissional</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-3 p-4 border-t border-gray-200">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2.5 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 bg-primary text-white px-4 py-2.5 rounded-lg font-medium hover:opacity-90 transition-opacity"
          >
            {type === "budget" ? "Imprimir" : "Gerar PDF"}
          </button>
        </div>
      </div>
    </div>
  )
}
