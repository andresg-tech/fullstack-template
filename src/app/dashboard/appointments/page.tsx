import { getAppointments } from "@/app/actions/appointments"
import { getPatients } from "@/app/actions/patients"
import { AppointmentForm } from "./AppointmentForm"
import { EditAppointmentModal } from "./EditAppointmentModal"
import { Calendar, Clock, User } from "lucide-react"

export default async function AppointmentsPage() {
  const [appointments, patients] = await Promise.all([
    getAppointments(),
    getPatients()
  ])

  const statusColors: Record<string, string> = {
    SCHEDULED: "bg-blue-500/20 text-blue-400 border-blue-500/20",
    COMPLETED: "bg-green-500/20 text-green-400 border-green-500/20",
    CANCELLED: "bg-red-500/20 text-red-400 border-red-500/20",
  }

  const statusLabels: Record<string, string> = {
    SCHEDULED: "Programada",
    COMPLETED: "Completada",
    CANCELLED: "Cancelada",
  }

  return (
    <div className="w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <Calendar className="w-8 h-8 text-indigo-500" /> Mi Agenda
          </h1>
          <p className="text-gray-400 mt-1">Visualiza y organiza tus próximas sesiones.</p>
        </div>
        <AppointmentForm patients={patients.map(p => ({id: p.id, name: p.name}))} />
      </div>

      <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-sm">
        {appointments.length === 0 ? (
          <div className="p-12 text-center text-gray-400">
            <p>No tienes citas en tu historial.</p>
            <p className="text-sm mt-2">Haz clic en "Agendar Cita" para empezar.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-white/10 text-sm text-gray-400 bg-black/20">
                  <th className="p-4 font-medium">Fecha y Hora</th>
                  <th className="p-4 font-medium">Consultante</th>
                  <th className="p-4 font-medium">Estado</th>
                  <th className="p-4 font-medium">Notas</th>
                  <th className="p-4 font-medium text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {appointments.map(app => (
                  <tr key={app.id} className="hover:bg-white/5 transition-colors">
                    <td className="p-4">
                      <div className="font-medium text-white capitalize">
                        {app.date.toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                      </div>
                      <div className="text-sm text-gray-400 flex items-center gap-1 mt-1">
                        <Clock className="w-3 h-3" /> {app.date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})} ({app.duration} min)
                      </div>
                    </td>
                    <td className="p-4 font-medium text-gray-200">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-gray-500" />
                        {app.patient.name}
                      </div>
                    </td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium border ${statusColors[app.status]}`}>
                        {statusLabels[app.status] || app.status}
                      </span>
                    </td>
                    <td className="p-4 text-sm text-gray-400 max-w-xs truncate" title={app.notes || ""}>
                      {app.notes || "-"}
                    </td>
                    <td className="p-4 text-right">
                      <EditAppointmentModal appointment={app} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
