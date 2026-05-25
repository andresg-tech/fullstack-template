import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { Activity, CreditCard, DollarSign, Users } from "lucide-react"

export default async function DashboardPage() {
  const session = await auth()

  if (!session) {
    redirect("/login")
  }

  return (
    <div className="flex-1 p-8 max-w-7xl mx-auto w-full">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-gray-400">Bienvenido de nuevo, {session.user?.name || session.user?.email}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { title: "Ingresos Totales", value: "$45,231.89", icon: DollarSign, trend: "+20.1% este mes", color: "text-green-400" },
          { title: "Nuevos Usuarios", value: "+2350", icon: Users, trend: "+180.1% este mes", color: "text-blue-400" },
          { title: "Ventas", value: "+12,234", icon: CreditCard, trend: "+19% este mes", color: "text-purple-400" },
          { title: "Activos Ahora", value: "+573", icon: Activity, trend: "+201 desde la última hora", color: "text-pink-400" },
        ].map((stat, i) => (
          <div key={i} className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-sm font-medium text-gray-400">{stat.title}</h3>
              <stat.icon className={`w-4 h-4 ${stat.color}`} />
            </div>
            <div className="text-2xl font-bold mb-1">{stat.value}</div>
            <p className="text-xs text-emerald-400">{stat.trend}</p>
          </div>
        ))}
      </div>

      <div className="p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm min-h-[400px] flex flex-col items-center justify-center">
        <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
          <Activity className="w-8 h-8 text-indigo-400" />
        </div>
        <div className="text-center">
          <p className="text-xl font-semibold mb-2">Área de Contenido Protegido</p>
          <p className="text-sm text-gray-400 max-w-md mx-auto">
            ¡Felicidades! Has implementado exitosamente un sistema de autenticación completo. 
            Solo los usuarios con sesión activa pueden ver esta página.
          </p>
        </div>
      </div>
    </div>
  )
}
