import prisma from "./db";

import {
    createPatient,
    getAllPatients,
    updatePatient
} from "./patients";

import {
    createDoctor,
    getAllDoctors
} from "./doctors";

import {
    createAppointment,
    getAllAppointments,
    updateAppointmentStatus
} from "./appointments";

async function main() {
    try {
        // Create a patient
        const patient = await createPatient(
            "Anu",
            "anu@example.com",
            "9876543210",
            new Date("2002-05-15")
        );
        console.log("Patient created:", patient);

        // Create a doctor
        const doctor = await createDoctor(
            "Dr. Ravi",
            "Cardiology",
            "ravi@example.com"
        );
        console.log("Doctor created:", doctor);

        // Create an appointment
        const appointment = await createAppointment(
            patient.id,
            doctor.id,
            new Date("2027-01-15T10:30:00")
        );
        console.log("Appointment created:", appointment);

        // Read all records
        console.log("All patients:", await getAllPatients());
        console.log("All doctors:", await getAllDoctors());
        console.log("All appointments:", await getAllAppointments());

        // Update a patient
        const updatedPatient = await updatePatient(
            patient.id,
            "Anu Kumar",
            "9876543211"
        );
        console.log("Updated patient:", updatedPatient);

        // Update appointment status
        const updatedAppointment = await updateAppointmentStatus(
            appointment.id,
            "completed"
        );
        console.log("Updated appointment:", updatedAppointment);

    } catch (error) {
        console.error("Database error:", error);
    } finally {
        await prisma.$disconnect();
    }
}

main();