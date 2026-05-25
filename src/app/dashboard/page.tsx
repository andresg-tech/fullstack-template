import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { Activity, Calendar, Users, Clock } from "lucide-react"
import { prisma } from "@/lib/prisma"

export default async function DashboardPage() {
  const session = await auth()
  if (!session) redirect("/login")

  // Calcular métricas
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const tomorrow = new Date(today)
  tomorrow.setDate(tomorrow.getDate() + 1)

  const [totalPatients, todaysAppointments, upcomingAppointments] = await Promise.all([
    prisma.patient.count({ where: { therapistId: session.user.id } }),
    prisma.appointment.findMany({
      where: {
        therapistId: session.user.id,
        date: { gte: today, lt: tomorrow },
        status: { not: 'CANCELLED' }
      },
      include: { patient: true },
      orderBy: { date: 'asc' }
    }),
    prisma.appointment.findMany({
      where: {
        therapistId: session.user.id,
        date: { gte: today },
        status: 'SCHEDULED'
      },
      include: { patient: true },
      orderBy: { date: 'asc' },
      take: 5
    })
  ])

  return (
    <div className="w-full">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Resumen Diario</h1>
        <p className="text-gray-400">Hola {session.user?.name}, este es tu estado actual.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-sm font-medium text-gray-400">Consultantes Activos</h3>
            <Users className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-3xl font-bold">{totalPatients}</div>
        </div>
        <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-sm font-medium text-gray-400">Citas para Hoy</h3>
            <Activity className="w-4 h-4 text-green-400" />
          </div>
          <div className="text-3xl font-bold">{todaysAppointments.length}</div>
        </div>
        <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-sm font-medium text-gray-400">Próxima Cita</h3>
            <Clock className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-xl font-bold">
            {upcomingAppointments.length > 0 
              ? upcomingAppointments[0].date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) 
              : 'Libre'}
          </div>
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-indigo-400" />
          Tus próximas citas programadas
        </h2>
        {upcomingAppointments.length === 0 ? (
          <div className="text-center py-12 bg-black/20 rounded-xl border border-white/5">
            <p className="text-gray-400">No tienes citas programadas próximamente.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {upcomingAppointments.map(app => (
              <div key={app.id} className="flex justify-between items-center p-4 rounded-xl bg-black/40 border border-white/5 hover:bg-black/60 transition-colors">
                <div>
                  <p className="font-medium text-white">{app.patient.name}</p>
                  <p className="text-sm text-gray-400">{app.date.toLocaleString()}</p>
                </div>
                <div className="px-3 py-1 rounded-full text-xs font-medium bg-indigo-500/20 text-indigo-300">
                  {app.duration} min
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
