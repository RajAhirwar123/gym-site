import AnimatedSection from "@/components/AnimatedSection";
import { Instagram, Twitter, Facebook, Award } from "lucide-react";
import heroImg from "@/assets/hero-gym.jpg";

const trainers = [
  {
    name: "Alex Martinez",
    specialty: "Strength & Conditioning",
    experience: "12 years",
    certs: ["NSCA-CSCS", "ACE-CPT"],
    bio: "Former competitive powerlifter turned elite coach. Alex specializes in building raw strength and athletic performance.",
    initials: "AM",
  },
  {
    name: "Sarah Johnson",
    specialty: "Yoga & Flexibility",
    experience: "8 years",
    certs: ["RYT-500", "ACE Group Fitness"],
    bio: "A dedicated yogi with a passion for helping others find balance, flexibility, and inner peace through movement.",
    initials: "SJ",
  },
  {
    name: "James Wilson",
    specialty: "CrossFit & HIIT",
    experience: "10 years",
    certs: ["CrossFit L3", "USAW"],
    bio: "High-energy coach who pushes boundaries. James has coached competitors at regional CrossFit events.",
    initials: "JW",
  },
  {
    name: "Maria Santos",
    specialty: "Nutrition & Weight Loss",
    experience: "6 years",
    certs: ["Precision Nutrition L2", "ISSA-CPT"],
    bio: "Combines training and nutrition science to deliver sustainable fat loss and body recomposition results.",
    initials: "MS",
  },
  {
    name: "David Chen",
    specialty: "Bodybuilding & Physique",
    experience: "14 years",
    certs: ["IFBB Pro", "NASM-CPT"],
    bio: "IFBB Pro competitor and posing coach, David brings stage-level precision to every client's physique goals.",
    initials: "DC",
  },
  {
    name: "Emma Roberts",
    specialty: "Zumba & Dance Fitness",
    experience: "7 years",
    certs: ["Zumba ZIN", "AFAA Group"],
    bio: "Energy personified. Emma's classes are the most popular in the club — expect to sweat and smile.",
    initials: "ER",
  },
];

const Trainers = () => (
  <div>
    <section className="relative h-[50vh] flex items-center justify-center">
      <img src={heroImg} alt="Trainers" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
      <div className="hero-overlay absolute inset-0" />
      <div className="relative z-10 text-center px-4">
        <AnimatedSection>
          <p className="text-primary font-semibold uppercase tracking-widest text-sm mb-3">Our Team</p>
          <h1 className="section-title">Expert <span className="text-gradient-red">Trainers</span></h1>
        </AnimatedSection>
      </div>
    </section>

    <section className="section-padding bg-background">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {trainers.map((t, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div className="glass-card overflow-hidden hover-lift group">
                <div className="h-48 gradient-red flex items-center justify-center">
                  <span className="font-oswald text-5xl font-bold text-primary-foreground/30 group-hover:text-primary-foreground/50 transition-colors">
                    {t.initials}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-oswald text-xl font-bold uppercase">{t.name}</h3>
                  <p className="text-primary font-semibold text-sm mt-1">{t.specialty}</p>
                  <p className="text-muted-foreground text-xs mt-1">{t.experience} experience</p>
                  <p className="text-muted-foreground text-sm mt-3 leading-relaxed">{t.bio}</p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {t.certs.map((c) => (
                      <span key={c} className="flex items-center gap-1 text-xs bg-secondary px-2 py-1 rounded">
                        <Award className="h-3 w-3 text-primary" />
                        {c}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-3 mt-4 pt-4 border-t border-border">
                    {[Instagram, Facebook, Twitter].map((Icon, j) => (
                      <a key={j} href="#" className="text-muted-foreground hover:text-primary transition-colors">
                        <Icon className="h-4 w-4" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default Trainers;
