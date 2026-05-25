"use client"
import { useState } from "react"
import { createAppointment } from "@/app/actions/appointments"
import { Plus, X } from "lucide-react"

type Patient = { id: string, name: string }

export function AppointmentForm({ patients }: { patients: Patient[] }) {
  const [isOpen, setIsOpen] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    const formData = new FormData(e.currentTarget)
    
    // Convert datetime-local string to Date object
    const dateStr = formData.get("date") as string
    const date = new Date(dateStr)

    try {
      await createAppointment({
        patientId: formData.get("patientId") as string,
        date,
        duration: parseInt(formData.get("duration") as string),
        notes: formData.get("notes") as string,
      })
      setIsOpen(false)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors"
      >
        <Plus className="w-4 h-4" /> Agendar Cita
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-neutral-900 border border-white/10 p-6 rounded-2xl w-full max-w-md shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">Nueva Cita</h2>
              <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white"><X className="w-5 h-5"/></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Consultante *</label>
                <select required name="patientId" className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-white">
                  <option value="">Selecciona un consultante</option>
                  {patients.map(p => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
                {patients.length === 0 && (
                  <p className="text-xs text-red-400 mt-1">Debes registrar un consultante primero.</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Fecha y Hora *</label>
                <input required name="date" type="datetime-local" className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-white [color-scheme:dark]" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Duración (minutos) *</label>
                <select required name="duration" defaultValue="60" className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-white">
                  <option value="30">30 minutos</option>
                  <option value="45">45 minutos</option>
                  <option value="60">60 minutos (1 hora)</option>
                  <option value="90">90 minutos (1.5 horas)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Notas de la sesión</label>
                <textarea name="notes" rows={2} className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-white" placeholder="Tema a tratar..."></textarea>
              </div>
              <button 
                disabled={loading || patients.length === 0}
                type="submit" 
                className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-lg font-medium transition-colors mt-6"
              >
                {loading ? "Guardando..." : "Confirmar Cita"}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
