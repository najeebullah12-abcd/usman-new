// Appointment Booking Types
export interface PatientInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
}

export interface AppointmentRequest {
  patient: PatientInfo;
  doctorId: string;
  serviceId: string;
  date: string;
  time: string;
  notes?: string;
}

// Contact Form Types
export interface ContactForm {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

// Newsletter Types
export interface NewsletterForm {
  email: string;
}

// Doctor Types
export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  credentials: string[];
  experience: number;
  rating: number;
  available: boolean;
}

// Service Types
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

// Testimonial Types
export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  avatar?: string;
}

// FAQ Types
export interface FAQ {
  id: string;
  question: string;
  answer: string;
}