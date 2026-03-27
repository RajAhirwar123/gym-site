import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import AnimatedSection from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin, Clock, MessageCircle, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import heroImg from "@/assets/hero-gym.jpg";

const Contact = () => {
  const { toast } = useToast();
  const [searchParams] = useSearchParams();
  const selectedPlan = searchParams.get("plan");
  const selectedPrice = searchParams.get("price");

  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  useEffect(() => {
    if (selectedPlan) {
      setForm((prev) => ({
        ...prev,
        message: `I'm interested in the ${selectedPlan} plan (${selectedPrice}). Please contact me with more details.`,
      }));
    }
  }, [selectedPlan, selectedPrice]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast({ title: "Please fill all required fields", variant: "destructive" });
      return;
    }
    toast({ title: "Message sent!", description: "We'll get back to you within 24 hours." });
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  const contactInfo = [
    { icon: Phone, label: "Phone", value: "+1 (555) 123-4567" },
    { icon: Mail, label: "Email", value: "info@titanfitness.com" },
    { icon: MapPin, label: "Address", value: "123 Fitness Avenue, Gym City, GC 10001" },
    { icon: Clock, label: "Hours", value: "Mon-Fri: 5AM-11PM | Sat-Sun: 6AM-9PM" },
  ];

  return (
    <div>
      <section className="relative h-[50vh] flex items-center justify-center">
        <img src={heroImg} alt="Contact" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
        <div className="hero-overlay absolute inset-0" />
        <div className="relative z-10 text-center px-4">
          <AnimatedSection>
            <p className="text-primary font-semibold uppercase tracking-widest text-sm mb-3">Get In Touch</p>
            <h1 className="section-title">Contact <span className="text-gradient-red">Us</span></h1>
            {selectedPlan && (
              <p className="mt-3 text-lg font-barlow text-primary-foreground/90">
                Selected Plan: <span className="font-bold text-primary">{selectedPlan}</span> — {selectedPrice}
              </p>
            )}
          </AnimatedSection>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <AnimatedSection direction="left">
              <h2 className="font-oswald text-3xl font-bold uppercase mb-6">Send Us a <span className="text-gradient-red">Message</span></h2>
              {selectedPlan && (
                <div className="mb-6 p-4 rounded-lg bg-primary/10 border border-primary/20">
                  <p className="text-sm font-semibold text-primary">📋 Selected Plan: {selectedPlan} — {selectedPrice}</p>
                </div>
              )}
              <form onSubmit={handleSubmit} className="space-y-4">
                <Input placeholder="Your Name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="bg-secondary border-border h-12" maxLength={100} />
                <Input placeholder="Your Email *" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="bg-secondary border-border h-12" maxLength={255} />
                <Input placeholder="Phone Number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="bg-secondary border-border h-12" maxLength={20} />
                <Textarea placeholder="Your Message *" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="bg-secondary border-border min-h-[140px]" maxLength={1000} />
                <Button type="submit" size="lg" className="w-full gradient-red text-primary-foreground font-oswald uppercase tracking-wider border-0">
                  Send Message <Send className="ml-2 h-4 w-4" />
                </Button>
              </form>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <h2 className="font-oswald text-3xl font-bold uppercase mb-6">Contact <span className="text-gradient-red">Info</span></h2>
              <div className="space-y-6 mb-8">
                {contactInfo.map((c, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg gradient-red flex items-center justify-center flex-shrink-0">
                      <c.icon className="h-5 w-5 text-primary-foreground" />
                    </div>
                    <div>
                      <p className="font-oswald font-bold uppercase text-sm">{c.label}</p>
                      <p className="text-muted-foreground text-sm">{c.value}</p>
                    </div>
                  </div>
                ))}
              </div>
              <a href="https://wa.me/15551234567" target="_blank" rel="noopener noreferrer">
                <Button className="w-full bg-[hsl(142,70%,40%)] hover:bg-[hsl(142,70%,35%)] text-primary-foreground font-oswald uppercase tracking-wider">
                  <MessageCircle className="mr-2 h-5 w-5" /> Chat on WhatsApp
                </Button>
              </a>
              <div className="mt-8 rounded-lg overflow-hidden border border-border h-64">
                <iframe title="Titan Fitness Location" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1!2d-73.98!3d40.75!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQ1JzAwLjAiTiA3M8KwNTgnNDguMCJX!5e0!3m2!1sen!2sus!4v1" width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
