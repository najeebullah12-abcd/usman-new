import { Reveal, StaggerReveal, RevealItem } from "@/components/effects/Reveal";
import { Link } from "react-router-dom";

export function Services() {
  return (
    <main className="relative z-10">
      {/* Hero */}
      <section className="pt-12 pb-16 md:pb-24 px-4 md:px-12 max-w-[1280px] mx-auto relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-secondary-fixed/20 to-transparent rounded-bl-full -z-10 blur-3xl opacity-50" />
        <Reveal>
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container-high border border-outline-variant/30 mb-6">
              <svg className="w-4 h-4 text-secondary" fill="currentColor" viewBox="0 0 24 24">
                <path d="M13 3L4 14h7v7l9-11h-7V3z" />
              </svg>
              <span className="font-mono text-xs text-secondary uppercase tracking-widest">
                Precision Healthcare
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-on-surface mb-6 tracking-tight">
              Advanced Medical
              <br />
              <span className="text-gradient-cyan">Specialties</span>
            </h1>
            <p className="font-sans text-lg md:text-xl text-on-surface-variant mb-8 max-w-2xl leading-relaxed">
              Discover our comprehensive range of clinical services, combining human empathy with
              state-of-the-art computational intelligence for proactive health management.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Bento Grid */}
      <section className="pb-16 md:pb-24 px-4 md:px-12 max-w-[1280px] mx-auto">
        <StaggerReveal>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[320px]">
            {/* Cardiology Large */}
            <RevealItem className="md:col-span-8 glass-card rounded-xl p-8 md:p-10 relative overflow-hidden group flex flex-col justify-between">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary-fixed-dim/30 rounded-full blur-3xl -mr-10 -mt-10 transition-all duration-500 group-hover:bg-primary-fixed-dim/50" />
              <div className="flex justify-between items-start relative z-10">
                <div className="max-w-2xl">
                  <div className="inline-flex px-3 py-1 rounded-full bg-secondary-container/30 text-secondary-container font-mono text-xs mb-4">
                    Core Specialty
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl text-on-surface mb-3">Cardiology</h2>
                  <p className="font-sans text-base text-on-surface-variant max-w-md">
                    Precision diagnostics and advanced interventions for optimal cardiovascular health.
                    Utilizing AI-driven predictive modeling for heart disease prevention.
                  </p>
                </div>
                <div className="w-16 h-16 rounded-full bg-surface shadow-sm flex items-center justify-center glow-cyan">
                  <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
              </div>
              <div className="relative z-10 flex justify-between items-end mt-8">
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 font-sans text-sm text-on-surface-variant">
                    <svg className="w-4 h-4 text-secondary" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                    </svg>
                    Echocardiography
                  </li>
                  <li className="flex items-center gap-2 font-sans text-sm text-on-surface-variant">
                    <svg className="w-4 h-4 text-secondary" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                    </svg>
                    Electrophysiology
                  </li>
                  <li className="flex items-center gap-2 font-sans text-sm text-on-surface-variant">
                    <svg className="w-4 h-4 text-secondary" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                    </svg>
                    Interventional Procedures
                  </li>
                </ul>
                <Link to="/booking" className="inline-flex items-center gap-2 text-primary font-medium hover:text-on-primary-fixed-variant transition-colors">
                  Explore <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
                </Link>
              </div>
            </RevealItem>

            {/* Neurology Tall */}
            <RevealItem className="md:col-span-4 md:row-span-2 glass-card rounded-xl p-8 relative overflow-hidden group flex flex-col">
              <div className="absolute bottom-0 right-0 w-full h-1/2 bg-gradient-to-t from-surface-container-high/50 to-transparent -z-0" />
              <div className="flex-grow relative z-10">
                <div className="w-12 h-12 rounded-lg bg-surface-container-lowest border border-outline-variant/30 flex items-center justify-center mb-6 shadow-sm">
                  <svg className="w-6 h-6 text-secondary" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <h2 className="font-display text-2xl text-on-surface mb-3">Neurology</h2>
                <p className="font-sans text-base text-on-surface-variant mb-6">
                  Comprehensive care for the brain and nervous system, integrating cutting-edge imaging
                  and neuro-cognitive therapies.
                </p>
                <div className="space-y-4 mb-8">
                  <div className="p-4 rounded-lg bg-surface-container-lowest border border-outline-variant/20 shadow-sm">
                    <h3 className="font-sans text-sm font-semibold text-on-surface mb-1">Neuro-Imaging</h3>
                    <p className="font-sans text-xs text-on-surface-variant">High-resolution functional MRI analysis.</p>
                  </div>
                  <div className="p-4 rounded-lg bg-surface-container-lowest border border-outline-variant/20 shadow-sm">
                    <h3 className="font-sans text-sm font-semibold text-on-surface mb-1">Cognitive Health</h3>
                    <p className="font-sans text-xs text-on-surface-variant">Preventative cognitive decline programs.</p>
                  </div>
                </div>
              </div>
              <button className="w-full py-3 rounded-lg border border-primary text-primary font-medium hover:bg-primary/5 transition-colors relative z-10">
                Learn More
              </button>
            </RevealItem>

            {/* Preventive Care */}
            <RevealItem className="md:col-span-4 glass-card rounded-xl p-6 relative overflow-hidden group">
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-tertiary-fixed-dim/20 rounded-full blur-xl" />
              <div className="flex flex-col h-full justify-between relative z-10">
                <div>
                  <div className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center mb-4 shadow-sm">
                    <svg className="w-5 h-5 text-tertiary" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.293 9 11.622 5.176-1.329 9-6.03 9-11.622 0-1.081-.143-2.101-.416-3.04z" />
                    </svg>
                  </div>
                  <h2 className="font-display text-xl font-bold text-on-surface mb-2">Preventive Care</h2>
                  <p className="font-sans text-sm text-on-surface-variant">
                    Proactive health screenings, genomic profiling, and lifestyle optimization.
                  </p>
                </div>
                <Link to="/booking" className="inline-flex items-center gap-1 text-tertiary font-medium hover:underline mt-4 text-sm">
                  Details <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
                </Link>
              </div>
            </RevealItem>

            {/* Oncology */}
            <RevealItem className="md:col-span-4 glass-card rounded-xl p-6 relative overflow-hidden group">
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-error-container/30 rounded-full blur-2xl" />
              <div className="flex flex-col h-full justify-between relative z-10">
                <div>
                  <div className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center mb-4 shadow-sm">
                    <svg className="w-5 h-5 text-on-surface" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                    </svg>
                  </div>
                  <h2 className="font-display text-xl font-bold text-on-surface mb-2">Precision Oncology</h2>
                  <p className="font-sans text-sm text-on-surface-variant">
                    Targeted therapies and advanced genomic sequencing for personalized cancer treatment.
                  </p>
                </div>
                <Link to="/booking" className="inline-flex items-center gap-1 text-on-surface font-medium hover:underline mt-4 text-sm">
                  Details <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
                </Link>
              </div>
            </RevealItem>
          </div>
        </StaggerReveal>
      </section>

      {/* CTA */}
      <section className="pb-16 md:pb-24 px-4 md:px-12 max-w-[1280px] mx-auto">
        <Reveal>
          <div className="max-w-4xl mx-auto glass-card rounded-xl p-12 md:p-16 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-secondary/5 -z-10" />
            <h2 className="font-display text-3xl md:text-4xl text-on-surface mb-4">
              Not sure where to start?
            </h2>
            <p className="font-sans text-lg text-on-surface-variant mb-8 max-w-xl mx-auto">
              Schedule a comprehensive health evaluation with our primary care team to design a
              personalized care pathway.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <Link
                to="/booking"
                className="w-full sm:w-auto bg-on-surface text-surface font-sans text-base font-medium px-8 py-3 rounded-full hover:bg-on-surface-variant transition-colors"
              >
                Book Consultation
              </Link>
              <Link
                to="/specialists"
                className="w-full sm:w-auto bg-transparent border border-outline text-on-surface font-sans text-base font-medium px-8 py-3 rounded-full hover:bg-surface-container-low transition-colors"
              >
                View All Doctors
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
