import prisma from "./db.js";

// CREATE
export async function createAppointment(
    patientId: number,
    doctorId: number,
    appointmentDate: Date
) {
    return await prisma.appointment.create({
        data: {
            patientId,
            doctorId,
            appointmentDate,
            status: "scheduled"
        }
    });
}

// READ ALL
export async function getAllAppointments() {
    return await prisma.appointment.findMany({
        include: {
            patient: true,
            doctor: true
        }
    });
}

// READ ONE
export async function getAppointmentById(id: number) {
    return await prisma.appointment.findUnique({
        where: { id },
        include: {
            patient: true,
            doctor: true
        }
    });
}

// UPDATE
export async function updateAppointmentStatus(
    id: number,
    status: "scheduled" | "completed" | "cancelled"
) {
    return await prisma.appointment.update({
        where: { id },
        data: { status }
    });
}

// DELETE
export async function deleteAppointment(id: number) {
    return await prisma.appointment.delete({
        where: { id }
    });
}