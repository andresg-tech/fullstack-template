"use server"

import { prisma } from "@/lib/prisma"
import { auth } from "@/auth"
import { revalidatePath } from "next/cache"

export async function getAppointments() {
  const session = await auth()
  if (!session?.user?.id) throw new Error("No autorizado")

  return await prisma.appointment.findMany({
    where: { therapistId: session.user.id },
    include: { patient: true },
    orderBy: { date: 'asc' }
  })
}

export async function createAppointment(data: { patientId: string, date: Date, duration: number, notes?: string }) {
  const session = await auth()
  if (!session?.user?.id) throw new Error("No autorizado")

  const appointment = await prisma.appointment.create({
    data: {
      ...data,
      therapistId: session.user.id
    }
  })

  revalidatePath('/dashboard/appointments')
  revalidatePath('/dashboard')
  return appointment
}

export async function updateAppointmentStatus(id: string, status: string) {
  const session = await auth()
  if (!session?.user?.id) throw new Error("No autorizado")

  const appointment = await prisma.appointment.update({
    where: { id, therapistId: session.user.id },
    data: { status }
  })

  revalidatePath('/dashboard/appointments')
  revalidatePath('/dashboard')
  return appointment
}

export async function updateAppointment(id: string, data: { date: Date, duration: number, notes?: string, status: string }) {
  const session = await auth()
  if (!session?.user?.id) throw new Error("No autorizado")

  const appointment = await prisma.appointment.update({
    where: { id, therapistId: session.user.id },
    data
  })

  revalidatePath('/dashboard/appointments')
  revalidatePath('/dashboard')
  return appointment
}
