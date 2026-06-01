import { z } from "zod";

export const patientInfoSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  dateOfBirth: z.string().min(1, "Date of birth is required"),
});

export const appointmentRequestSchema = z.object({
  patient: patientInfoSchema,
  doctorId: z.string().min(1, "Please select a doctor"),
  serviceId: z.string().min(1, "Please select a service"),
  date: z.string().min(1, "Please select a date"),
  time: z.string().min(1, "Please select a time"),
  notes: z.string().optional(),
});

export type PatientInfoFormData = z.infer<typeof patientInfoSchema>;
export type AppointmentRequestFormData = z.infer<typeof appointmentRequestSchema>;