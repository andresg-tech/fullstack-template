import { getPatients } from "@/app/actions/patients"
import { PatientForm } from "./PatientForm"
import { Users, Mail, Phone } from "lucide-react"

export default async function PatientsPage() {
  const patients = await getPatients()

  return (
    <div className="w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <Users className="w-8 h-8 text-blue-500" /> Consultantes
          </h1>
          <p className="text-gray-400 mt-1">Gestiona tu lista de pacientes y su información de contacto.</p>
        </div>
        <PatientForm />
      </div>

      <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-sm">
        {patients.length === 0 ? (
          <div className="p-12 text-center text-gray-400">
            <p>Aún no tienes consultantes registrados.</p>
            <p className="text-sm mt-2">Haz clic en "Nuevo Consultante" para empezar.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-sm text-gray-400 bg-black/20">
                  <th className="p-4 font-medium">Nombre</th>
                  <th className="p-4 font-medium">Contacto</th>
                  <th className="p-4 font-medium">Notas</th>
                  <th className="p-4 font-medium">Fecha de Registro</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {patients.map(patient => (
                  <tr key={patient.id} className="hover:bg-white/5 transition-colors">
                    <td className="p-4 font-medium text-white">{patient.name}</td>
                    <td className="p-4 text-sm text-gray-300">
                      {patient.email && <div className="flex items-center gap-2"><Mail className="w-3 h-3 text-gray-500"/> {patient.email}</div>}
                      {patient.phone && <div className="flex items-center gap-2 mt-1"><Phone className="w-3 h-3 text-gray-500"/> {patient.phone}</div>}
                      {!patient.email && !patient.phone && <span className="text-gray-500 italic">Sin datos</span>}
                    </td>
                    <td className="p-4 text-sm text-gray-400 max-w-xs truncate" title={patient.notes || ""}>
                      {patient.notes || "-"}
                    </td>
                    <td className="p-4 text-sm text-gray-400">
                      {patient.createdAt.toLocaleDateString()}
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
