import prisma from "./db";

// CREATE
export async function createPatient(
    name: string,
    email: string,
    phone: string,
    dateOfBirth: Date
) {
    return await prisma.patient.create({
        data: {
            name,
            email,
            phone,
            dateOfBirth
        }
    });
}

// READ ALL
export async function getAllPatients() {
    return await prisma.patient.findMany();
}

// READ ONE
export async function getPatientById(id: number) {
    return await prisma.patient.findUnique({
        where: { id }
    });
}

// UPDATE
export async function updatePatient(
    id: number,
    name: string,
    phone: string
) {
    return await prisma.patient.update({
        where: { id },
        data: {
            name,
            phone
        }
    });
}

// DELETE
export async function deletePatient(id: number) {
    return await prisma.patient.delete({
        where: { id }
    });
}