import Link from "next/link"
import { auth, signOut } from "@/auth"
import { LogOut, User } from "lucide-react"

export default async function Navbar() {
  const session = await auth()

  return (
    <nav className="border-b border-white/10 bg-black/50 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center group-hover:shadow-lg group-hover:shadow-indigo-500/25 transition-all">
              <span className="text-white font-bold text-xl">F</span>
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
              FullStack
            </span>
          </Link>

          <div className="flex items-center gap-4">
            {session?.user ? (
              <>
                <Link href="/dashboard" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                  Dashboard
                </Link>
                <div className="h-4 w-px bg-white/10 hidden sm:block" />
                <div className="hidden sm:flex items-center gap-2 text-sm text-gray-300 bg-white/5 px-3 py-1.5 rounded-full border border-white/5">
                  <User className="w-4 h-4 text-indigo-400" />
                  <span className="truncate max-w-[120px]">{session.user.name || session.user.email}</span>
                </div>
                <form action={async () => {
                  "use server"
                  await signOut({ redirectTo: "/login" })
                }}>
                  <button type="submit" title="Cerrar sesión" className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-400/10 rounded-full transition-all">
                    <LogOut className="w-4 h-4" />
                  </button>
                </form>
              </>
            ) : (
              <>
                <Link href="/login" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                  Iniciar Sesión
                </Link>
                <Link href="/register" className="text-sm font-medium bg-white text-black px-5 py-2 rounded-full hover:bg-gray-200 hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                  Registrarse
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
