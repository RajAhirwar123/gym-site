import AnimatedSection from "@/components/AnimatedSection";
import { Star, Quote } from "lucide-react";
import heroImg from "@/assets/hero-gym.jpg";

const testimonials = [
  { name: "Michael R.", role: "Lost 30kg", text: "Titan Fitness completely transformed my life. The trainers are world-class and the community keeps you motivated every single day.", rating: 5 },
  { name: "Sarah K.", role: "Marathon Runner", text: "The best gym I've ever trained at. Equipment is top-notch, and the cardio zone helped me train for my first marathon.", rating: 5 },
  { name: "David L.", role: "Gained 15kg Muscle", text: "Personal training here is unmatched. My trainer pushed me beyond what I thought was possible. Incredible results.", rating: 5 },
  { name: "Jessica M.", role: "Yoga Enthusiast", text: "The yoga classes are a sanctuary. Perfect blend of challenge and calm. I've never felt more balanced in my life.", rating: 5 },
  { name: "Chris P.", role: "CrossFit Athlete", text: "CrossFit programming is legit. The coaches know their stuff and the community is the most supportive I've seen.", rating: 5 },
  { name: "Amanda T.", role: "Weight Loss Journey", text: "From not being able to run a mile to completing a 10K. Titan gave me the tools and belief to transform.", rating: 5 },
];

const Testimonials = () => (
  <div>
    <section className="relative h-[50vh] flex items-center justify-center">
      <img src={heroImg} alt="Testimonials" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
      <div className="hero-overlay absolute inset-0" />
      <div className="relative z-10 text-center px-4">
        <AnimatedSection>
          <p className="text-primary font-semibold uppercase tracking-widest text-sm mb-3">Success Stories</p>
          <h1 className="section-title">What Members <span className="text-gradient-red">Say</span></h1>
        </AnimatedSection>
      </div>
    </section>

    <section className="section-padding bg-background">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div className="glass-card p-6 hover-lift h-full flex flex-col">
                <Quote className="h-8 w-8 text-primary/30 mb-4" />
                <p className="text-foreground/80 text-sm italic leading-relaxed flex-1">"{t.text}"</p>
                <div className="mt-4 pt-4 border-t border-border">
                  <div className="flex gap-1 mb-2">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} className="h-4 w-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="font-oswald font-bold uppercase">{t.name}</p>
                  <p className="text-primary text-xs font-semibold uppercase">{t.role}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default Testimonials;
