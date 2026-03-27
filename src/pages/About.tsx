import AnimatedSection from "@/components/AnimatedSection";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Trophy, Target, Eye, ArrowRight } from "lucide-react";
import gymInterior from "@/assets/gym-interior.jpg";
import heroImg from "@/assets/hero-gym.jpg";

const achievements = [
  "Certified by International Fitness Association",
  "Best Gym Award 2024 — City Fitness Council",
  "5000+ Successful Transformations",
  "ISO 9001 Certified Facility",
];

const About = () => (
  <div>
    {/* Page Hero */}
    <section className="relative h-[50vh] flex items-center justify-center">
      <img src={heroImg} alt="About Titan Fitness" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
      <div className="hero-overlay absolute inset-0" />
      <div className="relative z-10 text-center px-4">
        <AnimatedSection>
          <p className="text-primary font-semibold uppercase tracking-widest text-sm mb-3">About Us</p>
          <h1 className="section-title">Our <span className="text-gradient-red">Story</span></h1>
        </AnimatedSection>
      </div>
    </section>

    {/* Story */}
    <section className="section-padding gradient-dark">
      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <AnimatedSection direction="left">
          <img src={gymInterior} alt="Gym interior" loading="lazy" className="rounded-lg w-full h-80 object-cover" />
        </AnimatedSection>
        <AnimatedSection direction="right">
          <p className="text-primary font-semibold uppercase tracking-widest text-sm mb-3">Est. 2010</p>
          <h2 className="font-oswald text-3xl md:text-4xl font-bold uppercase mb-6">
            More Than a Gym — <span className="text-gradient-red">A Legacy</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Titan Fitness Club was founded with a single vision: to create a space where ordinary people achieve extraordinary results. What started as a small training studio has grown into one of the city's premier fitness destinations.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Our 15,000 sq ft facility features cutting-edge equipment, dedicated training zones, and a team of passionate professionals committed to helping you reach your full potential.
          </p>
        </AnimatedSection>
      </div>
    </section>

    {/* Mission & Vision */}
    <section className="section-padding bg-background">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
        <AnimatedSection>
          <div className="glass-card p-8">
            <div className="w-14 h-14 rounded-lg gradient-red flex items-center justify-center mb-4">
              <Target className="h-7 w-7 text-primary-foreground" />
            </div>
            <h3 className="font-oswald text-2xl font-bold uppercase mb-3">Our Mission</h3>
            <p className="text-muted-foreground leading-relaxed">
              To empower every individual to achieve their fitness goals through expert guidance, premium facilities, and an unwavering commitment to their success.
            </p>
          </div>
        </AnimatedSection>
        <AnimatedSection delay={0.15}>
          <div className="glass-card p-8">
            <div className="w-14 h-14 rounded-lg gradient-red flex items-center justify-center mb-4">
              <Eye className="h-7 w-7 text-primary-foreground" />
            </div>
            <h3 className="font-oswald text-2xl font-bold uppercase mb-3">Our Vision</h3>
            <p className="text-muted-foreground leading-relaxed">
              To be the most trusted fitness brand in the region, inspiring millions to live stronger, healthier lives through innovation and community.
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>

    {/* Achievements */}
    <section className="section-padding gradient-dark">
      <div className="container mx-auto max-w-3xl text-center">
        <AnimatedSection>
          <p className="text-primary font-semibold uppercase tracking-widest text-sm mb-3">Recognition</p>
          <h2 className="section-title mb-10">Achievements & <span className="text-gradient-red">Certifications</span></h2>
        </AnimatedSection>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {achievements.map((a, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div className="glass-card p-5 flex items-center gap-3">
                <Trophy className="h-6 w-6 text-primary flex-shrink-0" />
                <span className="text-sm font-medium">{a}</span>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* Founder Message */}
    <section className="section-padding bg-background">
      <div className="container mx-auto max-w-3xl text-center">
        <AnimatedSection>
          <div className="w-24 h-24 rounded-full gradient-red mx-auto mb-6 flex items-center justify-center">
            <span className="font-oswald text-3xl font-bold text-primary-foreground">JD</span>
          </div>
          <h3 className="font-oswald text-2xl font-bold uppercase mb-2">John Davidson</h3>
          <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-6">Founder & CEO</p>
          <p className="text-muted-foreground leading-relaxed italic text-lg">
            "I built Titan Fitness because I believe everyone deserves access to world-class training. This isn't just a gym — it's a movement. Every drop of sweat, every rep, every early morning — it all counts. Your transformation starts the moment you decide to show up."
          </p>
        </AnimatedSection>
        <AnimatedSection className="mt-10">
          <Link to="/contact">
            <Button className="gradient-red text-primary-foreground font-oswald uppercase tracking-wider border-0">
              Get In Touch <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </AnimatedSection>
      </div>
    </section>
  </div>
);

export default About;
