import { Link } from "react-router-dom";
import { Reveal, StaggerReveal, RevealItem } from "@/components/effects/Reveal";
import { DNAHelix } from "@/components/illustrations/DNAHelix";

// ============== HERO SECTION ==============
function HeroSection() {
  return (
    <section className="relative w-full min-h-[700px] md:min-h-[900px] flex items-center py-12 md:py-16 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-primary-fixed-dim/20 to-transparent rounded-bl-[100px]" />
      <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-secondary-container/20 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-4 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center relative z-10 w-full">
        {/* Left Content */}
        <div className="flex flex-col items-start gap-6 z-20">
          <Reveal delay={0}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-container/10 border border-primary-fixed-dim/30">
              <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 24 24">
                <path d="M13 3L4 14h7v7l9-11h-7V3z" />
              </svg>
              <span className="font-mono text-xs text-primary uppercase tracking-widest">
                Future-Ready Health
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-on-surface max-w-2xl leading-tight tracking-tight">
              Precision Medicine for a{" "}
              <span className="text-gradient">Visionary Future</span>.
            </h1>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="font-sans text-lg md:text-xl text-on-surface-variant max-w-xl leading-relaxed">
              Experience the intersection of human empathy and advanced computational intelligence.
              Proactive, personalized care designed for those who demand the best.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/booking"
                className="flex items-center gap-2 bg-primary text-on-primary px-8 py-4 rounded-full font-sans text-lg font-medium hover:bg-on-primary-fixed-variant transition-colors shadow-lg shadow-primary/20 hover:shadow-xl hover:scale-105 duration-300"
              >
                Book Appointment
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <button className="flex items-center gap-2 glass-panel text-on-surface px-8 py-4 rounded-full font-sans text-lg font-medium hover:bg-surface-container transition-all hover:scale-105 duration-300">
                <svg className="w-5 h-5 text-secondary" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
                Explore Technology
              </button>
            </div>
          </Reveal>

          <Reveal delay={0.4}>
            <div className="flex items-center gap-6 pt-6 border-t border-outline-variant/30 mt-2 w-full max-w-md">
              <div className="flex -space-x-4">
                <div className="w-12 h-12 rounded-full border-2 border-surface bg-surface-container-high overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=200&auto=format&fit=crop"
                    alt="Doctor"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="w-12 h-12 rounded-full border-2 border-surface bg-surface-container-high overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=200&auto=format&fit=crop"
                    alt="Doctor"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="w-12 h-12 rounded-full border-2 border-surface bg-surface-container-high overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=200&auto=format&fit=crop"
                    alt="Doctor"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-display text-lg font-bold text-on-surface">50+ Specialists</span>
                <span className="font-mono text-xs text-on-surface-variant">
                  World-class medical team
                </span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Right: 3D DNA Helix */}
        <Reveal delay={0.2}>
          <div className="relative w-full h-[400px] md:h-[500px] lg:h-[600px] flex items-center justify-center">
            <DNAHelix />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ============== SERVICES BENTO GRID ==============
function ServicesBento() {
  return (
    <section className="py-16 md:py-24 bg-surface-container-lowest/80 backdrop-blur-md relative border-y border-outline-variant/20">
      <div className="max-w-[1280px] mx-auto px-4 md:px-12">
        <Reveal>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl md:text-4xl text-on-surface mb-4">
                Our Precision Services
              </h2>
              <p className="font-sans text-lg text-on-surface-variant">
                Advanced diagnostic and therapeutic modalities tailored to your unique biological profile.
              </p>
            </div>
            <Link
              to="/services"
              className="text-primary font-medium hover:text-on-primary-fixed-variant transition-colors flex items-center gap-1 group"
            >
              View all services{" "}
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        </Reveal>

        <StaggerReveal delay={0.1}>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-[280px]">
            {/* Large Card - Genomic Sequencing */}
            <RevealItem className="md:col-span-2 lg:col-span-2 row-span-2 glass-card rounded-xl p-8 relative overflow-hidden group hover-glow">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent group-hover:scale-105 transition-transform duration-500" />
              <div className="relative z-10 flex flex-col h-full">
                <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center mb-4 shadow-sm border border-outline-variant/20">
                  <svg className="w-7 h-7 text-primary" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                  </svg>
                </div>
                <h3 className="font-display text-2xl md:text-3xl font-bold text-on-surface mb-2">
                  Genomic Sequencing
                </h3>
                <p className="font-sans text-base text-on-surface-variant max-w-md">
                  Comprehensive DNA analysis to predict susceptibilities and optimize your personalized
                  wellness protocol.
                </p>
              </div>
              <div className="mt-auto flex justify-between items-center relative z-10 pt-6 border-t border-outline-variant/20">
                <span className="font-mono text-xs text-primary uppercase tracking-wider font-semibold">
                  Flagship Service
                </span>
                <svg className="w-5 h-5 text-outline group-hover:text-primary transition-colors" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </div>
            </RevealItem>

            {/* Medium Card - Cardiology */}
            <RevealItem className="md:col-span-1 lg:col-span-2 row-span-1 glass-card rounded-xl p-6 border border-outline-variant/30 flex items-center gap-6 group relative overflow-hidden hover-glow">
              <div className="w-16 h-16 rounded-xl bg-secondary-container/20 flex items-center justify-center shrink-0">
                <svg className="w-8 h-8 text-secondary" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-on-surface mb-1">Advanced Cardiology</h3>
                <p className="font-sans text-sm text-on-surface-variant">
                  Next-generation imaging and continuous predictive monitoring.
                </p>
              </div>
            </RevealItem>

            {/* Small Card - Neurology */}
            <RevealItem className="glass-card rounded-xl p-6 border border-outline-variant/30 flex flex-col justify-between group hover-glow">
              <div className="w-12 h-12 rounded-xl bg-tertiary-container/10 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-tertiary" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-on-surface mb-1">Neuro-Optimization</h3>
                <p className="font-sans text-sm text-on-surface-variant">Cognitive mapping and performance enhancement.</p>
              </div>
            </RevealItem>

            {/* Small Card - Cellular Therapy */}
            <RevealItem className="bg-surface-container-high/80 rounded-xl p-6 border border-outline-variant/20 flex flex-col justify-between group relative overflow-hidden hover-glow">
              <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform duration-500">
                <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
                </svg>
              </div>
              <div className="relative z-10">
                <span className="inline-block px-3 py-1 bg-white rounded-full font-mono text-xs uppercase tracking-wider text-primary mb-4 font-bold shadow-sm">
                  New
                </span>
                <h3 className="font-display text-lg font-bold text-on-surface mb-1">Cellular Therapy</h3>
                <p className="font-sans text-sm text-on-surface-variant">Regenerative treatments for longevity.</p>
              </div>
            </RevealItem>
          </div>
        </StaggerReveal>
      </div>
    </section>
  );
}

// ============== WHY CHOOSE US ==============
function WhyChooseUs() {
  const features = [
    {
      title: "Zero Wait Times",
      desc: "Your time is invaluable. Appointments start exactly when scheduled.",
    },
    {
      title: "Integrated AI Diagnostics",
      desc: "Machine learning algorithms assist our specialists in identifying anomalies early.",
    },
    {
      title: "Concierge Experience",
      desc: "A dedicated care coordinator manages your entire health journey.",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-surface/50 backdrop-blur-sm relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary-fixed/50 to-transparent" />

      <div className="max-w-[1280px] mx-auto px-4 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <Reveal className="lg:col-span-5">
          <div className="flex flex-col gap-6">
            <h2 className="font-display text-3xl md:text-4xl text-on-surface">
              The Intelligence of Empathy
            </h2>
            <p className="font-sans text-lg text-on-surface-variant">
              We believe that true healing requires both cold precision and warm compassion. Our clinic
              is designed to be a sanctuary of science.
            </p>
            <ul className="flex flex-col gap-4 mt-2">
              {features.map((f, i) => (
                <li key={i} className="flex items-start gap-3 group">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center mt-1 shrink-0 group-hover:bg-primary/20 transition-colors">
                    <svg className="w-3.5 h-3.5 text-primary" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-display text-base font-bold text-on-surface">{f.title}</h4>
                    <p className="font-sans text-sm text-on-surface-variant">{f.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.2} className="lg:col-span-7">
          <div className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden border border-white/60 shadow-2xl bg-white hover-glow">
            <img
              src="https://images.unsplash.com/photo-1631214524020-7e18db9a8f91?q=80&w=1600&auto=format&fit=crop"
              alt="Modern clinic interior"
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute bottom-6 left-6 right-6 glass-panel p-6 rounded-xl flex justify-between items-center transition-all duration-300">
              <div>
                <div className="font-display text-xl font-bold text-on-surface">Clinical Serenity</div>
                <div className="font-sans text-sm text-on-surface-variant">Designed for peace of mind.</div>
              </div>
              <button className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-primary shadow-sm hover:scale-110 hover:shadow-md transition-all">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ============== TESTIMONIALS / STATS ==============
function StatsSection() {
  const stats = [
    { value: "25+", label: "Years of Excellence" },
    { value: "50+", label: "Specialists On Staff" },
    { value: "15K+", label: "Patients Treated" },
    { value: "98%", label: "Patient Satisfaction" },
  ];

  return (
    <section className="py-16 bg-gradient-to-r from-primary/5 via-secondary-container/5 to-primary/5 border-y border-outline-variant/10">
      <div className="max-w-[1280px] mx-auto px-4 md:px-12">
        <Reveal>
          <div className="text-center mb-10">
            <h3 className="font-display text-3xl md:text-4xl text-on-surface mb-3">
              Excellence in Every Measure
            </h3>
            <p className="font-sans text-lg text-on-surface-variant max-w-2xl mx-auto">
              Numbers that reflect our commitment to providing the highest standard of care.
            </p>
          </div>
        </Reveal>

        <StaggerReveal delay={0.1}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <RevealItem key={i} className="text-center">
                <div className="font-display text-4xl md:text-5xl font-bold text-gradient mb-2">
                  {s.value}
                </div>
                <div className="font-sans text-sm md:text-base text-on-surface-variant">{s.label}</div>
              </RevealItem>
            ))}
          </div>
        </StaggerReveal>
      </div>
    </section>
  );
}

// ============== CTA SECTION ==============
function CTASection() {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-[1280px] mx-auto px-4 md:px-12">
        <Reveal>
          <div className="glass-card rounded-2xl p-12 md:p-16 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-secondary-container/10 -z-0" />
            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="font-display text-3xl md:text-4xl text-on-surface mb-4">
                Ready to take control of your health?
              </h2>
              <p className="font-sans text-lg text-on-surface-variant mb-8">
                Schedule a consultation with our specialists today and experience the future of
                precision healthcare.
              </p>
              <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                <Link
                  to="/booking"
                  className="w-full sm:w-auto bg-primary text-on-primary font-sans text-base font-medium px-8 py-3 rounded-full hover:bg-on-primary-fixed-variant transition-colors"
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
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ============== MAIN HOME PAGE ==============
export function Home() {
  return (
    <main className="relative z-10">
      <HeroSection />
      <StatsSection />
      <ServicesBento />
      <WhyChooseUs />
      <CTASection />
    </main>
  );
}
