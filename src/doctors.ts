import prisma from "./db.js";

// CREATE
export async function createDoctor(
    name: string,
    specialty: string,
    email: string
) {
    return await prisma.doctor.create({
        data: {
            name,
            specialty,
            email
        }
    });
}

// READ ALL
export async function getAllDoctors() {
    return await prisma.doctor.findMany();
}

// READ ONE
export async function getDoctorById(id: number) {
    return await prisma.doctor.findUnique({
        where: { id }
    });
}

// UPDATE
export async function updateDoctor(
    id: number,
    specialty: string
) {
    return await prisma.doctor.update({
        where: { id },
        data: {
            specialty
        }
    });
}

// DELETE
export async function deleteDoctor(id: number) {
    return await prisma.doctor.delete({
        where: { id }
    });
}