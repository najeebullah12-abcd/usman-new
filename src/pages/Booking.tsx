import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { Reveal } from "@/components/effects/Reveal";

// Generate all time slots from 8 AM to 6 PM in 30-min increments
const allTimeSlots = [
  "08:00 AM",
  "08:30 AM",
  "09:00 AM",
  "09:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "01:00 PM",
  "01:30 PM",
  "02:00 PM",
  "02:30 PM",
  "03:00 PM",
  "03:30 PM",
  "04:00 PM",
  "04:30 PM",
  "05:00 PM",
  "05:30 PM",
  "06:00 PM",
];

const specialties = [
  { id: "cardiology", name: "Cardiology", icon: "❤️" },
  { id: "neurology", name: "Neurology", icon: "🧠" },
  { id: "oncology", name: "Oncology", icon: "🧬" },
  { id: "pediatrics", name: "Pediatrics", icon: "👶" },
  { id: "orthopedics", name: "Orthopedics", icon: "🦴" },
  { id: "dermatology", name: "Dermatology", icon: "🧴" },
  { id: "endocrinology", name: "Endocrinology", icon: "⚗️" },
  { id: "immunology", name: "Immunology", icon: "🛡️" },
  { id: "general", name: "General Checkup", icon: "🩺" },
  { id: "emergency", name: "Urgent Care", icon: "🚑" },
  { id: "dental", name: "Dental", icon: "🦷" },
  { id: "physical_therapy", name: "Physical Therapy", icon: "🏃" },
];

// Helper to generate days for a given month
function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function Booking() {
  const [step, setStep] = useState(1);
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>("general");
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  // Full date navigation state
  const today = new Date();

  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [selectedDate, setSelectedDate] = useState<{
    year: number;
    month: number;
    day: number;
  } | null>({
    year: today.getFullYear(),
    month: today.getMonth(),
    day: today.getDate(),
  });

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    dob: "",
    notes: "",
  });

  // Build calendar grid
  const calendarDays = useMemo(() => {
    const daysInMonth = getDaysInMonth(currentYear, currentMonth);
    const firstDay = getFirstDayOfMonth(currentYear, currentMonth);
    const cells: { day: number | null; isSelectable: boolean; isToday: boolean; isSelected: boolean; isPast: boolean }[] = [];

    // Empty cells before the first day
    for (let i = 0; i < firstDay; i++) {
      cells.push({ day: null, isSelectable: false, isToday: false, isSelected: false, isPast: true });
    }

    // Days of the month
                    for (let day = 1; day <= daysInMonth; day++) {
      const dateObj = new Date(currentYear, currentMonth, day);
      const isPast = dateObj < new Date(today.getFullYear(), today.getMonth(), today.getDate());
      const isToday =
        currentYear === today.getFullYear() &&
        currentMonth === today.getMonth() &&
        day === today.getDate();
      const isSelected = !!(
        selectedDate &&
        selectedDate.year === currentYear &&
        selectedDate.month === currentMonth &&
        selectedDate.day === day
      );

      cells.push({ day, isSelectable: !isPast, isToday, isSelected, isPast });
    }

    return cells;
  }, [currentYear, currentMonth, selectedDate, today]);

  const prevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const nextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const handleDateClick = (day: number | null, isPast: boolean) => {
    if (day === null || isPast) return;
    setSelectedDate({ year: currentYear, month: currentMonth, day });
    setSelectedTime(null); // Reset time on date change
  };

  const currentMonthYear = `${monthNames[currentMonth]} ${currentYear}`;

  const handleSubmit = () => {
    if (!formData.firstName || !formData.email || !formData.phone) {
      toast.error("Please fill in all required fields");
      return;
    }
    if (!selectedDate || !selectedTime) {
      toast.error("Please confirm date and time");
      return;
    }

    const dateStr = `${monthNames[selectedDate.month]} ${selectedDate.day}, ${selectedDate.year}`;
    toast.success("Appointment requested!", {
      description: `${dateStr} at ${selectedTime} — We'll confirm via email within 24 hours.`,
    });
    setTimeout(() => {
      setStep(1);
      setFormData({ firstName: "", lastName: "", email: "", phone: "", dob: "", notes: "" });
      setSelectedDate({ year: today.getFullYear(), month: today.getMonth(), day: today.getDate() });
      setSelectedTime(null);
      setSelectedSpecialty("general");
    }, 2500);
  };

  const nextStep = () => {
    if (step === 1 && !selectedSpecialty) {
      toast.error("Please select a specialty");
      return;
    }
    if (step === 2 && (!selectedDate || !selectedTime)) {
      toast.error("Please select date and time");
      return;
    }
    if (step < 3) setStep(step + 1);
    else handleSubmit();
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const dateSummary = selectedDate
    ? `${monthNames[selectedDate.month].slice(0, 3)} ${selectedDate.day}, ${selectedDate.year}`
    : "No date selected";

  return (
    <main className="relative z-10 flex-grow">
      <div className="flex-grow flex flex-col md:flex-row max-w-[1280px] mx-auto px-4 md:px-12 py-12 md:py-16 gap-6 md:gap-8 relative z-10">
        {/* Background Element */}
        <div className="absolute top-20 right-0 -z-10 opacity-40 pointer-events-none w-96 h-96 bg-gradient-to-br from-secondary-container to-transparent rounded-full blur-3xl mix-blend-multiply" />

        {/* Left Column */}
        <div className="w-full md:w-1/3 flex flex-col justify-start pt-4">
          <Reveal>
            <div className="mb-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-high text-primary font-mono text-xs mb-4">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M7 10h10v1H7v4H6v-4H2v-1h4V5h1v4h4v1zm4-5h2v2h-2V5zm0 12h2v2h-2v-2zm7-7h2v2h-2v-2zm-3.5 3.5h2v2h-2v-2zM5 17h2v2H5v-2z" />
                </svg>
                Scheduling
              </div>
              <h1 className="font-display text-3xl md:text-4xl text-on-surface mb-3">
                Book an Appointment
              </h1>
              <p className="font-sans text-base md:text-lg text-on-surface-variant leading-relaxed">
                Choose any date and time that works for you. Our intelligent routing will match you with the right specialist.
              </p>
            </div>

            {/* Current Selection Summary */}
            {(selectedDate || selectedTime || selectedSpecialty !== "general") && (
              <div className="glass-panel rounded-xl p-4 mb-8 text-sm">
                <div className="font-mono text-xs text-on-surface-variant uppercase mb-2 tracking-wider">
                  Your Current Selection
                </div>
                <div className="space-y-1 font-sans">
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant">Specialty:</span>
                    <span className="font-semibold text-primary">
                      {specialties.find((s) => s.id === selectedSpecialty)?.name || "General Checkup"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant">Date:</span>
                    <span className="font-semibold text-primary">{dateSummary}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant">Time:</span>
                    <span className="font-semibold text-primary">{selectedTime || "Not selected"}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Steps Indicator */}
            <div className="flex flex-col gap-4 relative">
              <div className="absolute left-[11px] top-2 bottom-2 w-[2px] bg-surface-container-high z-0" />

              <div
                className={`flex items-center gap-4 relative z-10 cursor-pointer transition-all ${
                  step >= 1 ? "text-primary" : "text-on-surface-variant"
                }`}
                onClick={() => setStep(1)}
              >
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                    step > 1
                      ? "bg-primary text-white shadow-[0_0_10px_rgba(0,53,197,0.3)]"
                      : step === 1
                      ? "bg-surface-container-highest border-2 border-primary text-primary"
                      : "bg-surface-container-highest border-2 border-outline-variant/30 text-outline"
                  }`}
                >
                  {step > 1 ? "✓" : "1"}
                </div>
                <span className="font-sans text-sm font-medium">Specialty</span>
              </div>

              <div
                className={`flex items-center gap-4 relative z-10 cursor-pointer transition-all ${
                  step >= 2 ? "text-primary" : "text-on-surface-variant"
                }`}
                onClick={() => step > 1 && setStep(2)}
              >
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                    step > 2
                      ? "bg-primary text-white shadow-[0_0_10px_rgba(0,53,197,0.3)]"
                      : step === 2
                      ? "bg-surface-container-highest border-2 border-primary text-primary"
                      : "bg-surface-container-highest border-2 border-outline-variant/30 text-outline"
                  }`}
                >
                  {step > 2 ? "✓" : "2"}
                </div>
                <span className="font-sans text-sm font-medium">Date & Time</span>
              </div>

              <div
                className={`flex items-center gap-4 relative z-10 cursor-pointer transition-all ${
                  step >= 3 ? "text-primary" : "text-on-surface-variant"
                }`}
                onClick={() => step > 2 && setStep(3)}
              >
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                    step === 3
                      ? "bg-surface-container-highest border-2 border-primary text-primary"
                      : step > 3
                      ? "bg-primary text-white"
                      : "bg-surface-container-highest border-2 border-outline-variant/30 text-outline"
                  }`}
                >
                  3
                </div>
                <span className="font-sans text-sm">Patient Details</span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Right Column - Form Area */}
        <div className="w-full md:w-2/3 flex flex-col gap-6">
          <AnimatePresence mode="wait">
            {/* Step 1: Specialty */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20, filter: "blur(8px)" }}
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, x: -20, filter: "blur(8px)" }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="glass-panel rounded-xl p-6 md:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.03)] relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-secondary-container/10 rounded-bl-full -z-10 transition-transform duration-500 group-hover:scale-110" />
                <h2 className="font-display text-xl md:text-2xl text-on-surface mb-6 flex items-center gap-2">
                  <svg className="w-6 h-6 text-secondary" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                  </svg>
                  Select Your Specialty
                </h2>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 mb-8">
                  {specialties.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setSelectedSpecialty(s.id)}
                      className={`p-4 rounded-lg text-center transition-all duration-200 ${
                        selectedSpecialty === s.id
                          ? "border-2 border-primary bg-primary-container/10 text-primary font-semibold shadow-sm ring-1 ring-primary/20"
                          : "border border-outline-variant/30 bg-surface-container-lowest text-on-surface hover:border-primary hover:bg-primary-container/5"
                      }`}
                    >
                      <div className="text-2xl mb-1">{s.icon}</div>
                      <div className="font-sans text-xs md:text-sm">{s.name}</div>
                    </button>
                  ))}
                </div>

                <div className="flex justify-end gap-4 pt-8 mt-8 border-t border-outline-variant/10">
                  <button
                    onClick={nextStep}
                    className="bg-primary text-on-primary px-8 py-3 rounded-full font-sans text-base font-medium hover:bg-on-primary-fixed-variant transition-colors shadow-[0_4px_14px_rgba(0,53,197,0.4)] hover:shadow-lg transform active:scale-95 flex items-center gap-2"
                  >
                    Select Date & Time
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 2: Date & Time — COMPLETELY FLEXIBLE */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20, filter: "blur(8px)" }}
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, x: -20, filter: "blur(8px)" }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="glass-panel rounded-xl p-6 md:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.03)] relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary-fixed-dim/10 rounded-bl-full -z-10 transition-transform duration-500 group-hover:scale-110" />
                <h2 className="font-display text-xl md:text-2xl text-on-surface mb-6 flex items-center gap-2">
                  <svg className="w-6 h-6 text-secondary" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v5l4.28 2.54.72-1.21-3.5-2.08V7z" />
                  </svg>
                  Select Availability
                </h2>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Full Calendar - can browse ANY month */}
                  <div className="bg-surface-container-lowest rounded-lg border border-outline-variant/30 p-4">
                    <div className="flex justify-between items-center mb-4">
                      <button
                        onClick={prevMonth}
                        className="p-2 rounded-lg text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors"
                        aria-label="Previous month"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                        </svg>
                      </button>
                      <span className="font-sans text-base font-semibold text-on-surface">
                        {currentMonthYear}
                      </span>
                      <button
                        onClick={nextMonth}
                        className="p-2 rounded-lg text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors"
                        aria-label="Next month"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                    </div>

                    <div className="grid grid-cols-7 gap-1 text-center mb-2">
                      {dayNames.map((d, i) => (
                        <span key={i} className="font-mono text-xs text-outline py-1">
                          {d[0]}
                        </span>
                      ))}
                    </div>

                    <div className="grid grid-cols-7 gap-1 text-center">
                      {calendarDays.map((cell, i) => {
                        if (cell.day === null) {
                          return <div key={i} className="py-2" />;
                        }
                        return (
                          <button
                            key={i}
                            disabled={cell.isPast && !cell.isToday}
                            onClick={() => handleDateClick(cell.day, cell.isPast && !cell.isToday)}
                            className={`py-2 font-sans text-sm rounded transition-all ${
                              cell.isPast && !cell.isToday
                                ? "text-outline/40 cursor-not-allowed"
                                : cell.isSelected
                                ? "bg-primary text-white shadow-sm font-semibold"
                                : cell.isToday
                                ? "text-primary font-semibold bg-primary-container/20 hover:bg-primary-container/30 cursor-pointer"
                                : "text-on-surface hover:bg-surface-container cursor-pointer"
                            }`}
                          >
                            {cell.day}
                          </button>
                        );
                      })}
                    </div>

                    {/* Month quick-jump */}
                    <div className="flex flex-wrap gap-2 justify-center mt-4 pt-4 border-t border-outline-variant/10">
                      <button
                        onClick={() => {
                          setCurrentYear(today.getFullYear());
                          setCurrentMonth(today.getMonth());
                        }}
                        className="font-mono text-xs px-3 py-1 rounded-full bg-surface-container-high text-primary hover:bg-primary-container/20 transition-colors"
                      >
                        Today
                      </button>
                      <button
                        onClick={() => {
                          const nextMonthToday = new Date(today.getFullYear(), today.getMonth() + 1, today.getDate());
                          setCurrentYear(nextMonthToday.getFullYear());
                          setCurrentMonth(nextMonthToday.getMonth());
                        }}
                        className="font-mono text-xs px-3 py-1 rounded-full bg-surface-container-high text-on-surface-variant hover:text-primary hover:bg-primary-container/20 transition-colors"
                      >
                        Next Month
                      </button>
                      <button
                        onClick={() => {
                          const next2Months = new Date(today.getFullYear(), today.getMonth() + 2, today.getDate());
                          setCurrentYear(next2Months.getFullYear());
                          setCurrentMonth(next2Months.getMonth());
                        }}
                        className="font-mono text-xs px-3 py-1 rounded-full bg-surface-container-high text-on-surface-variant hover:text-primary hover:bg-primary-container/20 transition-colors"
                      >
                        +2 Months
                      </button>
                      <button
                        onClick={() => {
                          const next3Months = new Date(today.getFullYear(), today.getMonth() + 3, today.getDate());
                          setCurrentYear(next3Months.getFullYear());
                          setCurrentMonth(next3Months.getMonth());
                        }}
                        className="font-mono text-xs px-3 py-1 rounded-full bg-surface-container-high text-on-surface-variant hover:text-primary hover:bg-primary-container/20 transition-colors"
                      >
                        +3 Months
                      </button>
                    </div>
                  </div>

                  {/* Time Slots - All selectable unless explicitly booked */}
                  <div className="flex flex-col gap-3">
                    <div className="font-sans text-sm font-medium text-on-surface-variant mb-1">
                      Available Times
                      {selectedDate && (
                        <span className="text-primary block font-mono text-xs mt-1">
                          {dateSummary}
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-3 gap-2 max-h-[400px] overflow-y-auto pr-1">
                      {allTimeSlots.map((time, i) => {
                        const isBooked =
                          time === "12:00 PM" ||
                          time === "12:30 PM";
                        const isSelected = selectedTime === time;
                        return (
                          <button
                            key={i}
                            disabled={isBooked}
                            onClick={() => setSelectedTime(time)}
                            className={`py-2 px-3 rounded-lg font-sans text-xs md:text-sm transition-all ${
                              isBooked
                                ? "border border-outline-variant/30 text-outline/40 opacity-50 cursor-not-allowed line-through"
                                : isSelected
                                ? "border-2 border-primary bg-primary-container/10 text-primary font-semibold shadow-sm ring-1 ring-primary/20"
                                : "border border-outline-variant/30 text-on-surface hover:border-primary hover:bg-primary-container/5 cursor-pointer"
                            }`}
                          >
                            {time}
                            {isBooked && " (Full)"}
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex flex-wrap gap-2 mt-2 pt-3 border-t border-outline-variant/10">
                      {/* Quick time presets */}
                      <button
                        onClick={() => !allTimeSlots[3].includes("Booked") && setSelectedTime(allTimeSlots[3])}
                        className="font-mono text-xs px-3 py-1 rounded-full bg-surface-container-high text-on-surface-variant hover:text-primary hover:bg-primary-container/20 transition-colors"
                      >
                        ⚡ 10:00 AM
                      </button>
                      <button
                        onClick={() => setSelectedTime("02:00 PM")}
                        className="font-mono text-xs px-3 py-1 rounded-full bg-surface-container-high text-on-surface-variant hover:text-primary hover:bg-primary-container/20 transition-colors"
                      >
                        ⚡ 2:00 PM
                      </button>
                      <button
                        onClick={() => setSelectedTime("04:30 PM")}
                        className="font-mono text-xs px-3 py-1 rounded-full bg-surface-container-high text-on-surface-variant hover:text-primary hover:bg-primary-container/20 transition-colors"
                      >
                        ⚡ 4:30 PM
                      </button>
                    </div>
                  </div>
                </div>

                {/* Selection Summary */}
                {(selectedDate || selectedTime) && (
                  <div className="mt-6 p-4 rounded-lg bg-primary-container/10 border border-primary-fixed-dim/30">
                    <div className="font-mono text-xs text-primary uppercase tracking-wider mb-1">Selected</div>
                    <div className="font-sans text-base font-semibold text-on-surface">
                      {dateSummary} • {selectedTime || "Pick a time above →"}
                    </div>
                  </div>
                )}

                <div className="flex justify-end gap-4 pt-8 mt-8 border-t border-outline-variant/10">
                  <button
                    onClick={prevStep}
                    className="px-6 py-3 rounded-full font-sans text-base font-medium text-on-surface-variant hover:bg-surface-container transition-colors"
                  >
                    Back
                  </button>
                  <button
                    onClick={nextStep}
                    disabled={!selectedDate || !selectedTime}
                    className="bg-primary text-on-primary px-8 py-3 rounded-full font-sans text-base font-medium hover:bg-on-primary-fixed-variant transition-colors shadow-[0_4px_14px_rgba(0,53,197,0.4)] hover:shadow-lg transform active:scale-95 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Patient Information
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 3: Patient Info */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20, filter: "blur(8px)" }}
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, x: -20, filter: "blur(8px)" }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="bg-surface-container-lowest rounded-xl p-6 md:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-outline-variant/10"
              >
                <h2 className="font-display text-xl md:text-2xl text-on-surface mb-6 flex items-center gap-2">
                  <svg className="w-6 h-6 text-secondary" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                  </svg>
                  Patient Information
                </h2>

                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col">
                      <label className="font-mono text-xs text-on-surface-variant mb-1">First Name *</label>
                      <input
                        type="text"
                        value={formData.firstName}
                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                        className="bg-surface-container-low border-0 border-b border-outline-variant focus:border-secondary-container focus:ring-0 px-3 py-2 transition-colors font-sans text-base outline-none"
                        placeholder="Jane"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="font-mono text-xs text-on-surface-variant mb-1">Last Name *</label>
                      <input
                        type="text"
                        value={formData.lastName}
                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                        className="bg-surface-container-low border-0 border-b border-outline-variant focus:border-secondary-container focus:ring-0 px-3 py-2 transition-colors font-sans text-base outline-none"
                        placeholder="Doe"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col">
                    <label className="font-mono text-xs text-on-surface-variant mb-1">Email Address *</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="bg-surface-container-low border-0 border-b border-outline-variant focus:border-secondary-container focus:ring-0 px-3 py-2 transition-colors font-sans text-base outline-none"
                      placeholder="jane.doe@example.com"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col">
                      <label className="font-mono text-xs text-on-surface-variant mb-1">Phone Number *</label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="bg-surface-container-low border-0 border-b border-outline-variant focus:border-secondary-container focus:ring-0 px-3 py-2 transition-colors font-sans text-base outline-none"
                        placeholder="(555) 123-4567"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="font-mono text-xs text-on-surface-variant mb-1">Date of Birth</label>
                      <input
                        type="date"
                        value={formData.dob}
                        onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                        className="bg-surface-container-low border-0 border-b border-outline-variant focus:border-secondary-container focus:ring-0 px-3 py-2 transition-colors font-sans text-base outline-none text-on-surface"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col">
                    <label className="font-mono text-xs text-on-surface-variant mb-1">
                      Reason for Visit (Optional)
                    </label>
                    <textarea
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      rows={3}
                      className="bg-surface-container-low border-0 border-b border-outline-variant focus:border-secondary-container focus:ring-0 px-3 py-2 transition-colors font-sans text-base outline-none resize-none"
                      placeholder="Briefly describe your symptoms or reason for booking..."
                    />
                  </div>

                  <div className="pt-4 flex flex-col sm:flex-row justify-end gap-4">
                    <button
                      type="button"
                      onClick={prevStep}
                      className="px-6 py-3 rounded-full font-sans text-base font-medium text-on-surface-variant hover:bg-surface-container transition-colors"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={nextStep}
                      className="bg-primary text-on-primary px-8 py-3 rounded-full font-sans text-base font-medium hover:bg-on-primary-fixed-variant transition-colors shadow-[0_4px_14px_rgba(0,53,197,0.4)] hover:shadow-lg transform active:scale-95 flex items-center gap-2"
                    >
                      Confirm Appointment
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </button>
                  </div>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </main>
  );
}
