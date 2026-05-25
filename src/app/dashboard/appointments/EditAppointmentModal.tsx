"use client"

import { useState, useEffect } from "react"
import { createPortal } from "react-dom"
import { updateAppointment } from "@/app/actions/appointments"
import { Edit2, X } from "lucide-react"

type Appointment = {
  id: string
  date: Date
  duration: number
  status: string
  notes: string | null
  patient: { name: string }
}

export function EditAppointmentModal({ appointment }: { appointment: Appointment }) {
  const [isOpen, setIsOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const tzOffset = appointment.date.getTimezoneOffset() * 60000
  const localISOTime = new Date(appointment.date.getTime() - tzOffset).toISOString().slice(0, 16)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    const formData = new FormData(e.currentTarget)
    
    const dateStr = formData.get("date") as string
    const date = new Date(dateStr)

    try {
      await updateAppointment(appointment.id, {
        date,
        duration: parseInt(formData.get("duration") as string),
        status: formData.get("status") as string,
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
        className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
        title="Editar Cita"
      >
        <Edit2 className="w-4 h-4" />
      </button>

      {isOpen && mounted && createPortal(
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-neutral-900 border border-white/10 p-6 rounded-2xl w-full max-w-md shadow-2xl max-h-[95vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-white">Editar Cita</h2>
              <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white"><X className="w-5 h-5"/></button>
            </div>
            
            <p className="text-sm text-gray-400 mb-4 text-left">
              Consultante: <span className="font-semibold text-white">{appointment.patient.name}</span>
            </p>

            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Estado</label>
                <select required name="status" defaultValue={appointment.status} className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-white">
                  <option value="SCHEDULED">Programada</option>
                  <option value="COMPLETED">Completada</option>
                  <option value="CANCELLED">Cancelada</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Fecha y Hora</label>
                <input required name="date" type="datetime-local" defaultValue={localISOTime} className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-white [color-scheme:dark]" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Duración (minutos)</label>
                <select required name="duration" defaultValue={appointment.duration.toString()} className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-white">
                  <option value="30">30 minutos</option>
                  <option value="45">45 minutos</option>
                  <option value="60">60 minutos (1 hora)</option>
                  <option value="90">90 minutos (1.5 horas)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Notas de la sesión</label>
                <textarea name="notes" rows={2} defaultValue={appointment.notes || ""} className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-white" placeholder="Tema a tratar..."></textarea>
              </div>
              <button 
                disabled={loading}
                type="submit" 
                className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-lg font-medium transition-colors mt-6"
              >
                {loading ? "Guardando..." : "Guardar Cambios"}
              </button>
            </form>
          </div>
        </div>,
        document.body
      )}
    </>
  )
}
