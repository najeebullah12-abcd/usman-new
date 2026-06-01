import { useState } from "react";
import { toast } from "sonner";
import { Reveal } from "@/components/effects/Reveal";
import { CLINIC_INFO } from "@/constants/clinic";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "General Inquiry",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill in all required fields");
      return;
    }
    toast.success("Message sent!", {
      description: "We'll get back to you within 24 business hours.",
    });
    setFormData({ name: "", email: "", phone: "", subject: "General Inquiry", message: "" });
  };

  return (
    <main className="relative z-10">
      {/* Hero */}
      <section className="pt-12 pb-12 md:pb-16 px-4 md:px-12 max-w-[1280px] mx-auto relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-secondary-fixed/20 to-transparent rounded-bl-full -z-10 blur-3xl opacity-50" />

        <Reveal>
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container-high border border-outline-variant/30 mb-6">
              <svg className="w-4 h-4 text-secondary" fill="currentColor" viewBox="0 0 24 24">
                <path d="M13 3L4 14h7v7l9-11h-7V3z" />
              </svg>
              <span className="font-mono text-xs text-secondary uppercase tracking-widest">Contact</span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-on-surface mb-6 tracking-tight">
              Let's Start Your <br />
              <span className="text-gradient-cyan">Health Journey</span>
            </h1>
            <p className="font-sans text-lg md:text-xl text-on-surface-variant mb-4 max-w-2xl leading-relaxed">
              Have questions about our services or want to schedule a consultation? We'd love to hear
              from you.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Contact Info Cards */}
      <section className="pb-12 px-4 md:px-12 max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Reveal delay={0}>
            <div className="glass-card rounded-2xl p-8 text-center group hover-glow border border-outline-variant/20">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/10 to-secondary-container/20 flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 12.414a8 8 0 11-5.657-5.657l1.414 1.414a6 6 0 018.486 8.486l1.414 1.414z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="font-display text-xl font-bold text-on-surface mb-2">Visit Us</h3>
              <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                {CLINIC_INFO.address}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="glass-card rounded-2xl p-8 text-center group hover-glow border border-outline-variant/20">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/10 to-secondary-container/20 flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <h3 className="font-display text-xl font-bold text-on-surface mb-2">Call Us</h3>
              <a
                href={`tel:${CLINIC_INFO.phone.replace(/\s+/g, "")}`}
                className="font-sans text-sm text-on-surface-variant leading-relaxed hover:text-primary transition-colors"
              >
                {CLINIC_INFO.phone}
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="glass-card rounded-2xl p-8 text-center group hover-glow border border-outline-variant/20">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/10 to-secondary-container/20 flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="font-display text-xl font-bold text-on-surface mb-2">Email Us</h3>
              <a
                href={`mailto:${CLINIC_INFO.email}`}
                className="font-sans text-sm text-on-surface-variant leading-relaxed hover:text-primary transition-colors"
              >
                {CLINIC_INFO.email}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Hours + Map */}
      <section className="pb-16 px-4 md:px-12 max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Hours */}
          <Reveal>
            <div className="glass-card rounded-2xl p-8 md:p-10 border border-outline-variant/20">
              <h2 className="font-display text-2xl md:text-3xl text-on-surface mb-6">Working Hours</h2>
              <div className="space-y-4">
                {[
                  { day: "Monday - Friday", hours: "8:00 AM - 5:00 PM", open: true },
                  { day: "Saturday", hours: "9:00 AM - 1:00 PM", open: true },
                  { day: "Sunday", hours: "Closed", open: false },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex justify-between items-center pb-4 border-b border-outline-variant/10 last:border-0 last:pb-0"
                  >
                    <span className="font-sans text-base text-on-surface-variant">{item.day}</span>
                    <span
                      className={`font-mono text-sm ${
                        item.open ? "text-primary font-semibold" : "text-outline"
                      }`}
                    >
                      {item.hours}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-8 p-4 rounded-lg bg-primary-container/10 border border-primary-fixed-dim/30">
                <p className="font-sans text-sm text-on-surface-variant">
                  <span className="font-semibold text-primary">Emergency:</span> For medical emergencies,
                  please call <span className="font-bold text-primary">911</span> or visit your nearest
                  emergency room.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Map / Contact Form */}
          <Reveal delay={0.2}>
            <div className="glass-card rounded-2xl p-8 md:p-10 border border-outline-variant/20">
              <h2 className="font-display text-2xl md:text-3xl text-on-surface mb-6">Send Us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="flex flex-col">
                    <label className="font-mono text-xs text-on-surface-variant mb-1">Name *</label>
                    <input
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="bg-surface-container-low border-0 border-b border-outline-variant focus:border-secondary-container focus:ring-0 px-3 py-2 transition-colors font-sans text-base outline-none"
                      placeholder="Your name"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="font-mono text-xs text-on-surface-variant mb-1">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="bg-surface-container-low border-0 border-b border-outline-variant focus:border-secondary-container focus:ring-0 px-3 py-2 transition-colors font-sans text-base outline-none"
                      placeholder="you@example.com"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="flex flex-col">
                    <label className="font-mono text-xs text-on-surface-variant mb-1">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="bg-surface-container-low border-0 border-b border-outline-variant focus:border-secondary-container focus:ring-0 px-3 py-2 transition-colors font-sans text-base outline-none"
                      placeholder="(555) 123-4567"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="font-mono text-xs text-on-surface-variant mb-1">Subject</label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="bg-surface-container-low border-0 border-b border-outline-variant focus:border-secondary-container focus:ring-0 px-3 py-2 transition-colors font-sans text-base outline-none text-on-surface"
                    >
                      <option>General Inquiry</option>
                      <option>Appointment Question</option>
                      <option>Billing Question</option>
                      <option>Medical Records</option>
                      <option>Feedback</option>
                    </select>
                  </div>
                </div>
                <div className="flex flex-col">
                  <label className="font-mono text-xs text-on-surface-variant mb-1">Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="bg-surface-container-low border-0 border-b border-outline-variant focus:border-secondary-container focus:ring-0 px-3 py-2 transition-colors font-sans text-base outline-none resize-none"
                    placeholder="How can we help you?"
                  />
                </div>
                <div className="pt-2">
                  <button
                    type="submit"
                    className="bg-primary text-on-primary px-10 py-3 rounded-full font-sans text-base font-medium hover:bg-on-primary-fixed-variant transition-colors shadow-[0_4px_14px_rgba(0,53,197,0.4)] hover:shadow-lg transform active:scale-95 flex items-center gap-2"
                  >
                    Send Message
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                  </button>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Map placeholder */}
      <section className="pb-20 px-4 md:px-12 max-w-[1280px] mx-auto">
        <Reveal>
          <div className="relative rounded-2xl overflow-hidden border border-outline-variant/30 shadow-2xl h-80 md:h-96 bg-gradient-to-br from-primary/5 to-secondary-container/10">
            <div className="absolute inset-0 flex items-center justify-center flex-col gap-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary-container flex items-center justify-center shadow-lg shadow-primary/20">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 12.414a8 8 0 11-5.657-5.657l1.414 1.414a6 6 0 018.486 8.486l1.414 1.414z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="font-display text-2xl font-bold text-on-surface">{CLINIC_INFO.name}</h3>
              <p className="font-sans text-base text-on-surface-variant text-center max-w-md">
                {CLINIC_INFO.address}
              </p>
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(CLINIC_INFO.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-2 glass-panel text-on-surface px-6 py-2.5 rounded-full font-sans text-sm font-medium hover:bg-surface-container transition-all"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
                Get Directions
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
