import AnimatedSection from "@/components/AnimatedSection";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle } from "lucide-react";
import heroImg from "@/assets/hero-gym.jpg";
import weightImg from "@/assets/weight-training.jpg";
import personalImg from "@/assets/personal-training.jpg";
import crossfitImg from "@/assets/crossfit.jpg";
import cardioImg from "@/assets/cardio.jpg";
import yogaImg from "@/assets/yoga.jpg";
import zumbaImg from "@/assets/zumba.jpg";
import nutritionImg from "@/assets/nutrition.jpg";

const services = [
  {
    title: "Weight Training",
    image: weightImg,
    desc: "Build muscle, increase strength, and sculpt your physique with our comprehensive weight training program.",
    benefits: ["Full range of free weights", "Cable machines & Smith machines", "Guided strength programs", "Progressive overload tracking"],
  },
  {
    title: "Personal Training",
    image: personalImg,
    desc: "Get 1-on-1 attention from certified trainers who design custom programs tailored to your goals.",
    benefits: ["Customized workout plans", "Form correction & safety", "Goal-oriented programming", "Flexible scheduling"],
  },
  {
    title: "Cardio Training",
    image: cardioImg,
    desc: "Boost your endurance and burn fat with our extensive cardio zone featuring the latest equipment.",
    benefits: ["Treadmills & ellipticals", "Rowing machines", "Stair climbers", "Heart rate monitoring"],
  },
  {
    title: "CrossFit",
    image: crossfitImg,
    desc: "Challenge yourself with high-intensity functional movements that build total-body fitness.",
    benefits: ["WOD programming", "Olympic lifting coaching", "Functional fitness", "Community-driven workouts"],
  },
  {
    title: "Zumba",
    image: zumbaImg,
    desc: "Dance your way to fitness with our high-energy Zumba classes that make working out fun.",
    benefits: ["Calorie-burning dance", "No experience needed", "Music-driven energy", "Full-body workout"],
  },
  {
    title: "Yoga",
    image: yogaImg,
    desc: "Find balance, improve flexibility, and reduce stress with expert-led yoga sessions.",
    benefits: ["Multiple yoga styles", "Mindfulness & breathing", "Flexibility improvement", "Stress relief"],
  },
  {
    title: "Diet & Nutrition Plans",
    image: nutritionImg,
    desc: "Fuel your progress with personalized nutrition plans designed by certified dietitians.",
    benefits: ["Custom meal plans", "Macro tracking", "Supplement guidance", "Weekly check-ins"],
  },
];

const Services = () => (
  <div>
    <section className="relative h-[50vh] flex items-center justify-center">
      <img src={heroImg} alt="Services" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
      <div className="hero-overlay absolute inset-0" />
      <div className="relative z-10 text-center px-4">
        <AnimatedSection>
          <p className="text-primary font-semibold uppercase tracking-widest text-sm mb-3">What We Offer</p>
          <h1 className="section-title">Our <span className="text-gradient-red">Services</span></h1>
        </AnimatedSection>
      </div>
    </section>

    <section className="section-padding bg-background">
      <div className="container mx-auto space-y-20">
        {services.map((s, i) => (
          <AnimatedSection key={i}>
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-10 items-center ${i % 2 !== 0 ? "lg:direction-rtl" : ""}`}>
              <div className={i % 2 !== 0 ? "lg:order-2" : ""}>
                <img src={s.image} alt={s.title} loading="lazy" className="rounded-lg w-full h-72 lg:h-80 object-cover" />
              </div>
              <div className={i % 2 !== 0 ? "lg:order-1" : ""}>
                <h2 className="font-oswald text-3xl font-bold uppercase mb-4">{s.title}</h2>
                <div className="red-line mb-4" />
                <p className="text-muted-foreground leading-relaxed mb-6">{s.desc}</p>
                <ul className="space-y-2 mb-6">
                  {s.benefits.map((b, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/membership">
                  <Button className="gradient-red text-primary-foreground font-oswald uppercase tracking-wider border-0">
                    Get Started <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </section>
  </div>
);

export default Services;
