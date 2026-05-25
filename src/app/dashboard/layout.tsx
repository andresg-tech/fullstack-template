import Link from "next/link"
import { Users, Calendar, LayoutDashboard } from "lucide-react"

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col md:flex-row flex-1 w-full max-w-7xl mx-auto p-4 gap-6 relative z-10">
      <aside className="w-full md:w-64 shrink-0">
        <nav className="flex md:flex-col gap-2 overflow-x-auto pb-2 md:pb-0 sticky top-24">
          <Link href="/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 transition-colors text-gray-300 hover:text-white whitespace-nowrap">
            <LayoutDashboard className="w-5 h-5" />
            <span className="font-medium">Resumen</span>
          </Link>
          <Link href="/dashboard/patients" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 transition-colors text-gray-300 hover:text-white whitespace-nowrap">
            <Users className="w-5 h-5" />
            <span className="font-medium">Consultantes</span>
          </Link>
          <Link href="/dashboard/appointments" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 transition-colors text-gray-300 hover:text-white whitespace-nowrap">
            <Calendar className="w-5 h-5" />
            <span className="font-medium">Mi Agenda</span>
          </Link>
        </nav>
      </aside>
      <div className="flex-1 min-w-0">
        {children}
      </div>
    </div>
  )
}
