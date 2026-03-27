import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, Mail, MapPin, Instagram, Facebook, Twitter, Youtube, Dumbbell } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Trainers", path: "/trainers" },
  { name: "Membership", path: "/membership" },
  { name: "Gallery", path: "/gallery" },
  { name: "Testimonials", path: "/testimonials" },
  { name: "Blog", path: "/blog" },
  { name: "Contact", path: "/contact" },
];

const Header = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="container mx-auto flex items-center justify-between h-16 md:h-20 px-4">
        <Link to="/" className="flex items-center gap-2">
          <Dumbbell className="h-8 w-8 text-primary" />
          <span className="font-oswald text-xl md:text-2xl font-bold uppercase tracking-wider">
            Titan <span className="text-primary">Fitness</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`font-barlow text-sm font-semibold uppercase tracking-wider transition-colors hover:text-primary ${
                location.pathname === link.path ? "text-primary" : "text-foreground/80"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex">
          <Link to="/contact">
            <Button variant="default" size="sm" className="gradient-red font-oswald uppercase tracking-wider text-primary-foreground border-0">
              Join Now
            </Button>
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden text-foreground p-2"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-background border-b border-border animate-fade-in">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setOpen(false)}
                className={`font-barlow text-sm font-semibold uppercase tracking-wider py-2 transition-colors hover:text-primary ${
                  location.pathname === link.path ? "text-primary" : "text-foreground/80"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/contact" onClick={() => setOpen(false)}>
              <Button variant="default" className="w-full gradient-red font-oswald uppercase tracking-wider text-primary-foreground border-0 mt-2">
                Join Now
              </Button>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

const Footer = () => (
  <footer className="bg-card border-t border-border">
    <div className="container mx-auto px-4 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <Link to="/" className="flex items-center gap-2 mb-4">
            <Dumbbell className="h-8 w-8 text-primary" />
            <span className="font-oswald text-xl font-bold uppercase tracking-wider">
              Titan <span className="text-primary">Fitness</span>
            </span>
          </Link>
          <p className="text-muted-foreground text-sm leading-relaxed mb-6">
            Transform your body, transform your life. Premium fitness club with world-class facilities and expert trainers.
          </p>
          <div className="flex gap-3">
            {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-oswald text-lg font-bold uppercase mb-4">Quick Links</h4>
          <nav className="flex flex-col gap-2">
            {navLinks.slice(0, 6).map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-muted-foreground text-sm hover:text-primary transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <h4 className="font-oswald text-lg font-bold uppercase mb-4">Services</h4>
          <nav className="flex flex-col gap-2">
            {["Weight Training", "Personal Training", "Cardio", "CrossFit", "Yoga", "Nutrition"].map((s) => (
              <Link
                key={s}
                to="/services"
                className="text-muted-foreground text-sm hover:text-primary transition-colors"
              >
                {s}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <h4 className="font-oswald text-lg font-bold uppercase mb-4">Contact Info</h4>
          <div className="flex flex-col gap-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-3">
              <MapPin className="h-4 w-4 text-primary flex-shrink-0" />
              <span>123 Fitness Avenue, Gym City, GC 10001</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-primary flex-shrink-0" />
              <span>+1 (555) 123-4567</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-primary flex-shrink-0" />
              <span>info@titanfitness.com</span>
            </div>
          </div>
          <div className="mt-4">
            <h5 className="font-oswald font-semibold text-sm uppercase mb-2">Hours</h5>
            <p className="text-sm text-muted-foreground">Mon - Fri: 5:00 AM - 11:00 PM</p>
            <p className="text-sm text-muted-foreground">Sat - Sun: 6:00 AM - 9:00 PM</p>
          </div>
        </div>
      </div>

      <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-muted-foreground text-sm">
          © 2026 Titan Fitness Club. All rights reserved.
        </p>
        <div className="flex gap-6 text-sm text-muted-foreground">
          <Link to="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link>
          <Link to="/terms-of-service" className="hover:text-primary transition-colors">Terms of Service</Link>
        </div>
      </div>
    </div>
  </footer>
);

const Layout = ({ children }: { children: React.ReactNode }) => (
  <div className="min-h-screen flex flex-col">
    <Header />
    <main className="flex-1 pt-16 md:pt-20">{children}</main>
    <Footer />
  </div>
);

export default Layout;
