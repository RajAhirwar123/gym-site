import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import AnimatedSection from "@/components/AnimatedSection";
import { Dumbbell, Users, Heart, Trophy, Shield, Clock, Star, ChevronRight, ArrowRight } from "lucide-react";
import heroImg from "@/assets/hero-gym.jpg";
import weightImg from "@/assets/weight-training.jpg";
import personalImg from "@/assets/personal-training.jpg";
import crossfitImg from "@/assets/crossfit.jpg";
import cardioImg from "@/assets/cardio.jpg";
import yogaImg from "@/assets/yoga.jpg";
import nutritionImg from "@/assets/nutrition.jpg";

const services = [
  { title: "Weight Training", image: weightImg, desc: "Build strength with premium equipment" },
  { title: "Personal Training", image: personalImg, desc: "1-on-1 expert coaching sessions" },
  { title: "CrossFit", image: crossfitImg, desc: "High-intensity functional training" },
  { title: "Cardio Training", image: cardioImg, desc: "State-of-the-art cardio machines" },
  { title: "Yoga", image: yogaImg, desc: "Mind-body balance & flexibility" },
  { title: "Nutrition Plans", image: nutritionImg, desc: "Custom diet plans for results" },
];

const stats = [
  { value: "5000+", label: "Active Members" },
  { value: "50+", label: "Expert Trainers" },
  { value: "15+", label: "Years Experience" },
  { value: "98%", label: "Client Satisfaction" },
];

const whyChoose = [
  { icon: Dumbbell, title: "Premium Equipment", desc: "Top-tier machines and free weights from the world's best brands." },
  { icon: Users, title: "Expert Trainers", desc: "Certified professionals dedicated to your transformation." },
  { icon: Shield, title: "Clean & Hygienic", desc: "Sanitized equipment and spotless facilities, always." },
  { icon: Trophy, title: "Proven Results", desc: "Thousands of success stories and body transformations." },
  { icon: Clock, title: "Flexible Hours", desc: "Open early morning to late night, 7 days a week." },
  { icon: Heart, title: "Community", desc: "A supportive, motivating environment for all fitness levels." },
];


const testimonials = [
  { name: "Michael R.", text: "Titan Fitness completely changed my life. Lost 30kg in 8 months with their amazing trainers!", rating: 5 },
  { name: "Sarah K.", text: "The best gym I've ever been to. Equipment is top-notch and the community is incredibly supportive.", rating: 5 },
  { name: "David L.", text: "Personal training here is world-class. My trainer pushed me beyond what I thought was possible.", rating: 5 },
];

const trainers = [
  { name: "Alex Martinez", specialty: "Strength & Conditioning", exp: "12 years" },
  { name: "Sarah Johnson", specialty: "Yoga & Flexibility", exp: "8 years" },
  { name: "James Wilson", specialty: "CrossFit & HIIT", exp: "10 years" },
];

const Index = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <img src={heroImg} alt="Titan Fitness Club gym interior" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
        <div className="hero-overlay absolute inset-0" />
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <AnimatedSection delay={0.2}>
            <p className="font-barlow text-primary font-semibold uppercase tracking-[0.3em] text-sm md:text-base mb-4">
              Welcome to Titan Fitness Club
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.4}>
            <h1 className="font-oswald text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold uppercase leading-[0.95] mb-6">
              Transform Your Body,<br />
              <span className="text-gradient-red">Transform Your Life</span>
            </h1>
          </AnimatedSection>
          <AnimatedSection delay={0.6}>
            <p className="text-foreground/70 text-base md:text-lg max-w-xl mx-auto mb-8">
              Unleash your potential with world-class equipment, expert trainers, and a community that pushes you to greatness.
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.8}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg" className="gradient-red text-primary-foreground font-oswald uppercase tracking-wider text-base px-8 border-0 animate-pulse-red">
                  Join Now <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="font-oswald uppercase tracking-wider text-base px-8 border-foreground/30 text-foreground hover:bg-foreground/10">
                  Book Free Trial
                </Button>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="gradient-red py-8">
        <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((stat, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div className="text-primary-foreground">
                <p className="font-oswald text-3xl md:text-4xl font-bold">{stat.value}</p>
                <p className="text-sm font-barlow uppercase tracking-wider opacity-80">{stat.label}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding gradient-dark">
        <div className="container mx-auto">
          <AnimatedSection className="text-center mb-16">
            <p className="text-primary font-semibold uppercase tracking-widest text-sm mb-3">Why Choose Us</p>
            <h2 className="section-title">The Titan <span className="text-gradient-red">Advantage</span></h2>
            <div className="red-line mx-auto mt-4" />
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChoose.map((item, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="glass-card p-6 hover-lift group">
                  <div className="w-14 h-14 rounded-lg gradient-red flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <item.icon className="h-7 w-7 text-primary-foreground" />
                  </div>
                  <h3 className="font-oswald text-xl font-bold uppercase mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <AnimatedSection className="text-center mb-16">
            <p className="text-primary font-semibold uppercase tracking-widest text-sm mb-3">Our Services</p>
            <h2 className="section-title">What We <span className="text-gradient-red">Offer</span></h2>
            <div className="red-line mx-auto mt-4" />
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <AnimatedSection key={i} delay={i * 0.08}>
                <Link to="/services" className="group block overflow-hidden rounded-lg relative h-72">
                  <img src={s.image} alt={s.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="font-oswald text-xl font-bold uppercase">{s.title}</h3>
                    <p className="text-muted-foreground text-sm mt-1">{s.desc}</p>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
          <AnimatedSection className="text-center mt-10">
            <Link to="/services">
              <Button variant="outline" className="font-oswald uppercase tracking-wider border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                View All Services <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </AnimatedSection>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <AnimatedSection className="text-center mb-16">
            <p className="text-primary font-semibold uppercase tracking-widest text-sm mb-3">Our Team</p>
            <h2 className="section-title">Expert <span className="text-gradient-red">Trainers</span></h2>
            <div className="red-line mx-auto mt-4" />
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {trainers.map((t, i) => (
              <AnimatedSection key={i} delay={i * 0.15}>
                <div className="glass-card p-6 text-center hover-lift">
                  <div className="w-24 h-24 rounded-full gradient-red mx-auto mb-4 flex items-center justify-center">
                    <Users className="h-10 w-10 text-primary-foreground" />
                  </div>
                  <h3 className="font-oswald text-xl font-bold uppercase">{t.name}</h3>
                  <p className="text-primary text-sm font-semibold mt-1">{t.specialty}</p>
                  <p className="text-muted-foreground text-sm mt-1">{t.exp} experience</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
          <AnimatedSection className="text-center mt-10">
            <Link to="/trainers">
              <Button variant="outline" className="font-oswald uppercase tracking-wider border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                Meet All Trainers <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding gradient-dark">
        <div className="container mx-auto">
          <AnimatedSection className="text-center mb-16">
            <p className="text-primary font-semibold uppercase tracking-widest text-sm mb-3">Testimonials</p>
            <h2 className="section-title">What Members <span className="text-gradient-red">Say</span></h2>
            <div className="red-line mx-auto mt-4" />
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {testimonials.map((t, i) => (
              <AnimatedSection key={i} delay={i * 0.15}>
                <div className="glass-card p-6 hover-lift">
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} className="h-5 w-5 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-foreground/80 text-sm italic mb-4">"{t.text}"</p>
                  <p className="font-oswald font-bold uppercase">{t.name}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="relative py-24 overflow-hidden">
        <img src={heroImg} alt="Gym background" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
        <div className="hero-overlay absolute inset-0" />
        <div className="relative z-10 container mx-auto px-4 text-center">
          <AnimatedSection>
            <h2 className="section-title mb-4">Ready to Start Your <span className="text-gradient-red">Transformation?</span></h2>
            <p className="text-foreground/70 text-lg max-w-xl mx-auto mb-8">
              Join Titan Fitness Club today and take the first step towards a stronger, healthier you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg" className="gradient-red text-primary-foreground font-oswald uppercase tracking-wider text-base px-8 border-0">
                  Start Your Journey <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="font-oswald uppercase tracking-wider text-base px-8 border-foreground/30 text-foreground hover:bg-foreground/10">
                  Contact Us
                </Button>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default Index;
