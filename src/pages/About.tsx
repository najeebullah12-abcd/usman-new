import { Reveal, StaggerReveal, RevealItem } from "@/components/effects/Reveal";
import { Link } from "react-router-dom";

const timeline = [
  { year: "2000", title: "Founded", desc: "Intelligent Care Medical Clinic was established with a vision for patient-first healthcare." },
  { year: "2010", title: "Expansion", desc: "Opened our state-of-the-art facility at 5507 El Cajon Blvd, San Diego." },
  { year: "2018", title: "AI Integration", desc: "Pioneered the integration of AI diagnostics to enhance clinical decision-making." },
  { year: "2023", title: "50+ Specialists", desc: "Expanded to over 50 world-class specialists across 15+ medical disciplines." },
  { year: "2024", title: "Precision Medicine", desc: "Launched genomic sequencing and personalized medicine programs for all patients." },
];

const values = [
  { title: "Compassion", desc: "Every patient deserves care delivered with genuine empathy and respect.", icon: "💙" },
  { title: "Innovation", desc: "We continuously adopt cutting-edge technology for better outcomes.", icon: "🔬" },
  { title: "Excellence", desc: "Clinical excellence guided by rigorous research and proven methodologies.", icon: "⭐" },
  { title: "Integrity", desc: "Transparent, ethical medical practice in every interaction.", icon: "🛡️" },
];

export function About() {
  return (
    <main className="relative z-10">
      {/* Hero */}
      <section className="pt-12 pb-16 md:pb-24 px-4 md:px-12 max-w-[1280px] mx-auto relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-primary-fixed-dim/20 to-transparent rounded-bl-full -z-10 blur-3xl opacity-50" />

        <Reveal>
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-container/10 border border-primary-fixed-dim/30 mb-6">
              <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 24 24">
                <path d="M13 3L4 14h7v7l9-11h-7V3z" />
              </svg>
              <span className="font-mono text-xs text-primary uppercase tracking-widest">About Us</span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-on-surface mb-6 tracking-tight">
              Precision Medicine for a{" "}
              <span className="text-gradient">Visionary Future</span>
            </h1>
            <p className="font-sans text-lg md:text-xl text-on-surface-variant mb-8 max-w-3xl leading-relaxed">
              Since 2000, Intelligent Care Medical Clinic has been at the intersection of human
              empathy and advanced computational intelligence. We believe that true healing requires
              both cold precision and warm compassion. Our clinic is designed to be a sanctuary of
              science — where medicine meets the future.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/booking"
                className="flex items-center gap-2 bg-primary text-on-primary px-8 py-4 rounded-full font-sans text-lg font-medium hover:bg-on-primary-fixed-variant transition-colors shadow-lg shadow-primary/20 hover:shadow-xl"
              >
                Book Appointment
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link
                to="/specialists"
                className="flex items-center gap-2 glass-panel text-on-surface px-8 py-4 rounded-full font-sans text-lg font-medium hover:bg-surface-container transition-all"
              >
                Meet Our Team
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Values */}
      <section className="py-16 md:py-20 px-4 md:px-12 max-w-[1280px] mx-auto bg-gradient-to-r from-primary/5 to-secondary-container/10 rounded-3xl border border-outline-variant/10">
        <Reveal>
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl text-on-surface mb-4">
              Our Core Values
            </h2>
            <p className="font-sans text-lg text-on-surface-variant max-w-2xl mx-auto">
              The principles that guide every decision and every interaction at Intelligent Care.
            </p>
          </div>
        </Reveal>

        <StaggerReveal delay={0.1}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <RevealItem
                key={i}
                className="glass-card rounded-xl p-8 text-center group hover-glow border border-outline-variant/20"
              >
                <div className="text-5xl mb-4">{v.icon}</div>
                <h3 className="font-display text-xl font-bold text-on-surface mb-2">{v.title}</h3>
                <p className="font-sans text-sm text-on-surface-variant leading-relaxed">{v.desc}</p>
              </RevealItem>
            ))}
          </div>
        </StaggerReveal>
      </section>

      {/* Story + Timeline */}
      <section className="py-16 md:py-24 px-4 md:px-12 max-w-[1280px] mx-auto">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-on-surface mb-4">
                Our Story
              </h2>
              <p className="font-sans text-base md:text-lg text-on-surface-variant leading-relaxed mb-4">
                What started as a small family practice has grown into a premier medical institution
                serving over 15,000 patients across San Diego and the surrounding communities. Our
                growth has always been guided by a simple principle: never lose sight of the individual
                behind the patient.
              </p>
              <p className="font-sans text-base md:text-lg text-on-surface-variant leading-relaxed">
                Today, our clinic combines over two decades of clinical experience with the latest
                advances in medical technology. From genomic sequencing to AI-assisted diagnostics, we
                offer healthcare that's genuinely prepared for the demands of tomorrow.
              </p>
            </div>
            <div className="relative h-[400px] rounded-2xl overflow-hidden border border-white/60 shadow-2xl hover-glow">
              <img
                src="https://images.unsplash.com/photo-1631214524020-7e18db9a8f91?q=80&w=1600&auto=format&fit=crop"
                alt="Modern clinic interior"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute bottom-6 left-6 right-6 glass-panel p-4 rounded-xl">
                <p className="font-display text-lg font-bold text-on-surface">5507 El Cajon Blvd B</p>
                <p className="font-sans text-sm text-on-surface-variant">San Diego, CA 92115</p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Timeline */}
        <Reveal>
          <h2 className="font-display text-3xl md:text-4xl text-on-surface text-center mb-12">
            Our Journey
          </h2>
        </Reveal>

        <StaggerReveal delay={0.1}>
          <div className="relative max-w-4xl mx-auto">
            <div className="absolute left-8 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary/30 via-secondary-container/40 to-primary/10 hidden sm:block" />

            <div className="flex flex-col gap-8">
              {timeline.map((item, i) => (
                <RevealItem
                  key={i}
                  className="flex gap-6 sm:gap-8 relative"
                >
                  <div className="relative flex-shrink-0 hidden sm:block">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary-container flex items-center justify-center shadow-lg shadow-primary/20 border-4 border-white z-10">
                      <span className="font-mono text-sm font-bold text-white">{item.year}</span>
                    </div>
                  </div>

                  <div className="flex-1 sm:pl-4 glass-card rounded-xl p-6 group hover-glow border border-outline-variant/20">
                    <div className="font-mono text-sm text-primary mb-1 sm:hidden">{item.year}</div>
                    <h3 className="font-display text-xl font-bold text-on-surface mb-2">{item.title}</h3>
                    <p className="font-sans text-sm text-on-surface-variant leading-relaxed">{item.desc}</p>
                  </div>
                </RevealItem>
              ))}
            </div>
          </div>
        </StaggerReveal>
      </section>

      {/* Stats */}
      <section className="py-16 bg-gradient-to-r from-primary/5 via-secondary-container/5 to-primary/5 border-y border-outline-variant/10">
        <div className="max-w-[1280px] mx-auto px-4 md:px-12">
          <StaggerReveal delay={0.1}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { value: "24+", label: "Years of Service" },
                { value: "50+", label: "Specialists" },
                { value: "15K+", label: "Patients" },
                { value: "15+", label: "Medical Specialties" },
              ].map((s, i) => (
                <RevealItem key={i}>
                  <div className="font-display text-4xl md:text-5xl font-bold text-gradient mb-2">
                    {s.value}
                  </div>
                  <div className="font-sans text-sm text-on-surface-variant">{s.label}</div>
                </RevealItem>
              ))}
            </div>
          </StaggerReveal>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 px-4 md:px-12 max-w-[1280px] mx-auto">
        <Reveal>
          <div className="glass-card rounded-2xl p-12 md:p-16 text-center relative overflow-hidden bg-gradient-to-r from-primary/5 to-secondary-container/10">
            <h2 className="font-display text-3xl md:text-4xl text-on-surface mb-4">
              Experience the Intelligent Care difference
            </h2>
            <p className="font-sans text-lg text-on-surface-variant mb-8 max-w-2xl mx-auto">
              Schedule a consultation with our specialists today and begin your journey toward precision health.
            </p>
            <Link
              to="/booking"
              className="inline-flex items-center gap-2 bg-primary text-on-primary px-10 py-4 rounded-full font-sans text-lg font-medium hover:bg-on-primary-fixed-variant transition-colors shadow-lg shadow-primary/20 hover:shadow-xl"
            >
              Book Your Visit
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
