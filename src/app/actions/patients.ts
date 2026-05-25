"use server"

import { prisma } from "@/lib/prisma"
import { auth } from "@/auth"
import { revalidatePath } from "next/cache"

export async function getPatients() {
  const session = await auth()
  if (!session?.user?.id) throw new Error("No autorizado")

  return await prisma.patient.findMany({
    where: { therapistId: session.user.id },
    orderBy: { createdAt: 'desc' }
  })
}

export async function createPatient(data: { name: string, email?: string, phone?: string, notes?: string }) {
  const session = await auth()
  if (!session?.user?.id) throw new Error("No autorizado")

  const patient = await prisma.patient.create({
    data: {
      ...data,
      therapistId: session.user.id
    }
  })

  revalidatePath('/dashboard/patients')
  return patient
}
