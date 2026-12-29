# Hospital Appointment API

## Project Overview
A hospital appointment management backend project built using
TypeScript, Prisma ORM, PostgreSQL and Node.js.

This project demonstrates CRUD operations and relational database
management through a hospital appointment system.

## Technologies Used
- Node.js
- TypeScript
- PostgreSQL
- Prisma ORM
- pgAdmin
- VS Code

## Database Models

### Patient
- ID
- Name
- Email
- Phone
- Date of Birth
- Created At

### Doctor
- ID
- Name
- Specialization

### Appointment
- ID
- Patient ID
- Doctor ID
- Appointment Date
- Status

## Database Relationships
- One Patient can have multiple appointments.
- One Doctor can have multiple appointments.
- Each Appointment belongs to one Patient and one Doctor.

## CRUD Operations
- Create records
- Read records
- Update records
- Delete records

CRUD operations are implemented for Patients, Doctors
and Appointments.

## Referential Integrity
- Cascade: Deleting a patient automatically deletes
  their associated appointments.
- Restrict: A doctor cannot be deleted while
  associated appointments exist.

## Project Structure

```text
my-api/
├── prisma/
│   ├── schema.prisma
│   └── migrations/
├── src/
│   ├── db.ts
│   ├── patients.ts
│   ├── doctors.ts
│   ├── appointments.ts
│   ├── seed.ts
│   └── test-relations.ts
├── .env
├── .gitignore
├── package.json
├── prisma.config.ts
└── README.md
```

## Installation and Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure the database

Create a `.env` file and configure your PostgreSQL
connection string.

```env
DATABASE_URL="your_postgresql_connection_string"
```

### 3. Generate Prisma Client

```bash
npx prisma generate
```

### 4. Run database migrations

```bash
npx prisma migrate dev
```

### 5. Run the project

```bash
npx tsx src/seed.ts
```

### 6. Test database relationships

```bash
npx tsx src/test-relations.ts
```

## Screenshots
Screenshots demonstrate:
- Record creation and retrieval
- Record updation
- Cascade and Restrict deletion rules

## Learning Outcomes
- PostgreSQL database management
- Prisma ORM integration
- TypeScript programming
- CRUD operations
- Relational database design
- Referential integrity

## Author
Srimathi Vijayakumar

## Academic Project
B.Tech CSE Applied AI – Kalvium

LU 2.5 – CRUD Assignment

## Assignment Submission
LU 2.5 – Hospital Appointment API CRUD Assignment.