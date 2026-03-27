import { useNavigate } from "react-router-dom";
import AnimatedSection from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight } from "lucide-react";
import heroImg from "@/assets/hero-gym.jpg";

const plans = [
  {
    name: "Monthly",
    price: "49",
    period: "/month",
    features: ["Full gym access", "Locker room access", "Free WiFi", "Fitness assessment", "Basic group classes"],
    popular: false,
  },
  {
    name: "Quarterly",
    price: "129",
    period: "/3 months",
    features: ["Everything in Monthly", "2 PT sessions/month", "Nutrition guide", "All group classes", "Sauna access", "Priority booking"],
    popular: true,
  },
  {
    name: "Yearly",
    price: "449",
    period: "/year",
    features: ["Everything in Quarterly", "Unlimited PT sessions", "Premium locker", "Guest passes (4/month)", "Free merchandise", "24/7 access"],
    popular: false,
  },
];

const ptPackages = [
  { sessions: "5 Sessions", price: "$150", perSession: "$30/session" },
  { sessions: "10 Sessions", price: "$250", perSession: "$25/session" },
  { sessions: "20 Sessions", price: "$400", perSession: "$20/session" },
];

const Membership = () => {
  const navigate = useNavigate();

  const handleSelectPlan = (planName: string, price: string, period: string) => {
    navigate(`/contact?plan=${encodeURIComponent(planName)}&price=${encodeURIComponent("$" + price + period)}`);
  };

  const handleSelectPT = (sessions: string, price: string) => {
    navigate(`/contact?plan=${encodeURIComponent("PT - " + sessions)}&price=${encodeURIComponent(price)}`);
  };

  return (
    <div>
      <section className="relative h-[50vh] flex items-center justify-center">
        <img src={heroImg} alt="Membership" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
        <div className="hero-overlay absolute inset-0" />
        <div className="relative z-10 text-center px-4">
          <AnimatedSection>
            <p className="text-primary font-semibold uppercase tracking-widest text-sm mb-3">Pricing</p>
            <h1 className="section-title">Membership <span className="text-gradient-red">Plans</span></h1>
          </AnimatedSection>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan, i) => (
              <AnimatedSection key={i} delay={i * 0.15}>
                <div className={`rounded-xl p-8 relative h-full flex flex-col ${plan.popular ? "gradient-red text-primary-foreground ring-2 ring-primary md:scale-105" : "glass-card"}`}>
                  {plan.popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-foreground text-background px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                      Most Popular
                    </span>
                  )}
                  <h3 className="font-oswald text-2xl font-bold uppercase">{plan.name}</h3>
                  <div className="mt-4 mb-6">
                    <span className="font-oswald text-5xl font-bold">${plan.price}</span>
                    <span className={`text-sm ${plan.popular ? "opacity-80" : "text-muted-foreground"}`}>{plan.period}</span>
                  </div>
                  <ul className="space-y-3 mb-8 flex-1">
                    {plan.features.map((f, j) => (
                      <li key={j} className="flex items-center gap-2 text-sm">
                        <Check className="h-4 w-4 flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Button
                    onClick={() => handleSelectPlan(plan.name, plan.price, plan.period)}
                    className={`w-full font-oswald uppercase tracking-wider ${plan.popular ? "bg-foreground text-background hover:bg-foreground/90" : "gradient-red text-primary-foreground border-0"}`}
                  >
                    Join Now <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection className="mt-24 text-center">
            <p className="text-primary font-semibold uppercase tracking-widest text-sm mb-3">Add-On</p>
            <h2 className="section-title mb-10">Personal Training <span className="text-gradient-red">Packages</span></h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {ptPackages.map((p, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="glass-card p-6 text-center hover-lift">
                  <h3 className="font-oswald text-xl font-bold uppercase mb-2">{p.sessions}</h3>
                  <p className="font-oswald text-3xl font-bold text-primary">{p.price}</p>
                  <p className="text-muted-foreground text-sm mt-1">{p.perSession}</p>
                  <Button
                    onClick={() => handleSelectPT(p.sessions, p.price)}
                    className="mt-4 w-full gradient-red text-primary-foreground font-oswald uppercase tracking-wider text-sm border-0"
                  >
                    Buy Now
                  </Button>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Membership;
