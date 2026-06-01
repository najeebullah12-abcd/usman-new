import { Reveal, StaggerReveal, RevealItem } from "@/components/effects/Reveal";
import { Orbital } from "@/components/illustrations/Orbital";
import { Link } from "react-router-dom";

const departments = [
  {
    name: "Advanced Cardiovascular Center",
    icon: "❤️",
    desc: "Pioneering non-invasive diagnostics and AI-driven predictive modeling for heart health. We integrate advanced computational intelligence with clinical excellence.",
  },
  {
    name: "Precision Neurology Center",
    icon: "🧠",
    desc: "Specializing in minimally invasive neurosurgery and cognitive enhancement. Utilizing state-of-the-art robotic assistance for neural precision.",
  },
  {
    name: "Genomic Oncology Center",
    icon: "🧬",
    desc: "Leading research in targeted genomic therapies. Developing customized treatment protocols based on individual genetic profiles for maximum efficacy.",
  },
  {
    name: "Endocrine & Metabolic",
    icon: "⚗️",
    desc: "Precision hormone therapy and metabolic health optimization. Personalized approaches to diabetes, thyroid, and weight management.",
  },
  {
    name: "Immunology Center",
    icon: "🛡️",
    desc: "Advanced immunotherapy and autoimmune disorder management. Cutting-edge biologic treatments and immune system profiling.",
  },
  {
    name: "Orthopedic Excellence",
    icon: "🦴",
    desc: "Minimally invasive orthopedic surgery and regenerative medicine. Robotics-assisted joint replacements and sports medicine.",
  },
];

const doctors = [
  {
    name: "Dr. Sarah Chen",
    specialty: "Chief Cardiologist",
    credential: "MD, PhD - Harvard Medical School",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=400&auto=format&fit=crop",
  },
  {
    name: "Dr. Marcus Williams",
    specialty: "Neurosurgery Director",
    credential: "MD - Johns Hopkins University",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=400&auto=format&fit=crop",
  },
  {
    name: "Dr. Isabella Rossi",
    specialty: "Oncology Research",
    credential: "MD, PhD - Memorial Sloan Kettering",
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=400&auto=format&fit=crop",
  },
  {
    name: "Dr. David Park",
    specialty: "Genomic Medicine",
    credential: "PhD, MD - Stanford University",
    image: "https://images.unsplash.com/photo-1537368910025-70035059f70c?q=80&w=400&auto=format&fit=crop",
  },
  {
    name: "Dr. Amara Johnson",
    specialty: "Endocrinology",
    credential: "MD - Yale School of Medicine",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=400&auto=format&fit=crop",
  },
  {
    name: "Dr. Robert Kim",
    specialty: "Orthopedic Surgery",
    credential: "MD - Columbia University",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=400&auto=format&fit=crop",
  },
];

export function Specialists() {
  return (
    <main className="relative z-10">
      {/* Hero */}
      <section className="flex flex-col md:flex-row items-center justify-between gap-12 pt-12 pb-16 md:pb-24 px-4 md:px-12 max-w-[1280px] mx-auto relative">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-fixed/20 to-transparent rounded-3xl -z-10 blur-3xl opacity-50" />

        <div className="max-w-2xl relative z-10">
          <Reveal>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-on-surface mb-6 tracking-tight">
              Meet Our <br />
              <span className="text-gradient">Visionary Specialists</span>
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="font-sans text-lg md:text-xl text-on-surface-variant mb-8 leading-relaxed">
              Precision health guided by human empathy. Our diverse team of leading specialists
              combines advanced computational intelligence with compassionate care to redefine your
              medical journey.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="glass-panel rounded-full p-2 flex flex-wrap items-center gap-2 max-w-fit">
              <button className="px-4 py-2 rounded-full bg-primary text-on-primary font-mono text-xs">
                All Departments
              </button>
              {["Cardiology", "Neurology", "Oncology", "Genetics"].map((d) => (
                <button
                  key={d}
                  className="px-4 py-2 rounded-full text-on-surface-variant hover:bg-surface-container-high transition-colors font-mono text-xs"
                >
                  {d}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.3}>
          <div className="hidden md:block">
            <div className="w-64 h-64 md:w-72 md:h-72 rounded-full border border-outline-variant/30 flex items-center justify-center relative bg-surface-container-lowest soft-shadow overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary-container/5 rounded-full" />
              <Orbital size={280} />
            </div>
          </div>
        </Reveal>
      </section>

      {/* Department Grid */}
      <section className="pb-16 md:pb-24 px-4 md:px-12 max-w-[1280px] mx-auto">
        <StaggerReveal delay={0.1}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {departments.map((dept, i) => (
              <RevealItem
                key={i}
                className="glass-panel rounded-2xl border border-outline-variant/20 soft-shadow overflow-hidden group hover:border-primary/30 transition-all duration-500 relative flex flex-col p-6 md:p-8"
              >
                <div className="w-16 h-16 rounded-2xl bg-secondary-container/10 flex items-center justify-center mb-4 text-3xl">
                  {dept.icon}
                </div>
                <h3 className="font-display text-xl text-on-surface mb-3">{dept.name}</h3>
                <p className="font-sans text-sm text-on-surface-variant flex-grow mb-4 leading-relaxed">
                  {dept.desc}
                </p>
                <div className="pt-4 border-t border-outline-variant/10">
                  <Link
                    to="/booking"
                    className="font-mono text-xs text-primary hover:underline flex items-center gap-1 group-hover:gap-2 transition-all"
                  >
                    Learn More <span>→</span>
                  </Link>
                </div>
              </RevealItem>
            ))}
          </div>
        </StaggerReveal>
      </section>

      {/* Doctor Profiles */}
      <section className="pb-16 md:pb-24 px-4 md:px-12 max-w-[1280px] mx-auto bg-gradient-to-r from-surface/50 to-secondary-container/30 py-16 md:py-20 rounded-3xl border border-outline-variant/10">
        <Reveal>
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl text-on-surface mb-4">
              Meet Our Leading Physicians
            </h2>
            <p className="font-sans text-lg text-on-surface-variant max-w-2xl mx-auto">
              A distinguished team of specialists, researchers, and clinicians at the forefront of medical innovation.
            </p>
          </div>
        </Reveal>

        <StaggerReveal delay={0.1}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {doctors.map((doc, i) => (
              <RevealItem
                key={i}
                className="glass-card rounded-2xl p-6 text-center group hover-glow border border-outline-variant/20"
              >
                <div className="relative w-32 h-32 mx-auto mb-4">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 to-secondary-container/20 group-hover:scale-110 transition-transform duration-500" />
                  <img
                    src={doc.image}
                    alt={doc.name}
                    className="relative w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg"
                  />
                  <div className="absolute bottom-1 right-1 w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary-container flex items-center justify-center shadow-lg border-2 border-white">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                    </svg>
                  </div>
                </div>
                <h3 className="font-display text-lg font-bold text-on-surface">{doc.name}</h3>
                <p className="font-sans text-sm text-primary font-medium mb-2">{doc.specialty}</p>
                <p className="font-mono text-xs text-on-surface-variant">{doc.credential}</p>
                <Link
                  to="/booking"
                  className="inline-flex items-center justify-center mt-6 px-6 py-2 rounded-full bg-primary/10 text-primary font-sans text-sm font-medium hover:bg-primary hover:text-white transition-colors w-full"
                >
                  Book Appointment
                </Link>
              </RevealItem>
            ))}
          </div>
        </StaggerReveal>
      </section>

      {/* CTA */}
      <section className="pb-20 px-4 md:px-12 max-w-[1280px] mx-auto">
        <Reveal>
          <div className="glass-card rounded-2xl p-10 md:p-16 text-center relative overflow-hidden bg-gradient-to-r from-primary/5 to-secondary-container/10">
            <h2 className="font-display text-3xl md:text-4xl text-on-surface mb-4">
              Ready to meet your specialist?
            </h2>
            <p className="font-sans text-lg text-on-surface-variant mb-8 max-w-2xl mx-auto">
              Schedule a consultation today and begin your journey toward precision health.
            </p>
            <Link
              to="/booking"
              className="inline-flex items-center gap-2 bg-primary text-on-primary px-10 py-4 rounded-full font-sans text-lg font-medium hover:bg-on-primary-fixed-variant transition-colors shadow-lg shadow-primary/20 hover:shadow-xl"
            >
              Schedule Consultation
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
