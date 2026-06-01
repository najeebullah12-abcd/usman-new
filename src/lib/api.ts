import type { 
  AppointmentRequest, 
  ContactForm, 
  NewsletterForm 
} from "@/types";

// API Configuration
const API_BASE_URL = "/api";

interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

// Generic API request helper
async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  const defaultHeaders: HeadersInit = {
    "Content-Type": "application/json",
  };

  const config: RequestInit = {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
  };

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    const data = await response.json();
    
    if (!response.ok) {
      return {
        success: false,
        error: data.message || "An error occurred",
      };
    }
    
    return {
      success: true,
      data,
    };
  } catch (error) {
    return {
      success: false,
      error: "Network error. Please try again.",
    };
  }
}

// Appointment Booking API
export const appointmentApi = {
  book: async (appointment: AppointmentRequest): Promise<ApiResponse<{ bookingId: string }>> => {
    return request("/appointments", {
      method: "POST",
      body: JSON.stringify(appointment),
    });
  },
  
  checkAvailability: async (date: string, doctorId: string): Promise<ApiResponse<string[]>> => {
    return request(`/appointments/availability?date=${date}&doctorId=${doctorId}`);
  },
};

// Contact Form API
export const contactApi = {
  submit: async (form: ContactForm): Promise<ApiResponse<{ messageId: string }>> => {
    return request("/contact", {
      method: "POST",
      body: JSON.stringify(form),
    });
  },
};

// Newsletter API
export const newsletterApi = {
  subscribe: async (form: NewsletterForm): Promise<ApiResponse<{ subscriberId: string }>> => {
    return request("/newsletter", {
      method: "POST",
      body: JSON.stringify(form),
    });
  },
};

// Patient Portal API (for future authentication integration)
export const patientApi = {
  getProfile: async (): Promise<ApiResponse<any>> => {
    return request("/patient/profile");
  },
  
  getAppointments: async (): Promise<ApiResponse<any[]>> => {
    return request("/patient/appointments");
  },
};