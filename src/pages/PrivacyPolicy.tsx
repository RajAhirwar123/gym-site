import AnimatedSection from "@/components/AnimatedSection";
import heroImg from "@/assets/hero-gym.jpg";

const PrivacyPolicy = () => (
  <div>
    <section className="relative h-[40vh] flex items-center justify-center">
      <img src={heroImg} alt="Privacy Policy" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
      <div className="hero-overlay absolute inset-0" />
      <div className="relative z-10 text-center px-4">
        <AnimatedSection>
          <h1 className="section-title">Privacy <span className="text-gradient-red">Policy</span></h1>
        </AnimatedSection>
      </div>
    </section>

    <section className="section-padding bg-background">
      <div className="container mx-auto max-w-3xl">
        <AnimatedSection>
          <p className="text-muted-foreground text-sm mb-8">Last updated: March 1, 2026</p>

          <div className="space-y-8">
            <div>
              <h2 className="font-oswald text-2xl font-bold uppercase mb-4">1. Information We Collect</h2>
              <p className="text-foreground/80 leading-relaxed mb-3">
                At Titan Fitness Club, we collect information you provide directly to us, such as when you create an account, sign up for a membership, register for a class, make a purchase, or contact us for support.
              </p>
              <p className="text-foreground/80 leading-relaxed">
                This information may include your name, email address, phone number, postal address, date of birth, payment information, fitness goals, and health information you choose to share with our trainers.
              </p>
            </div>

            <div>
              <h2 className="font-oswald text-2xl font-bold uppercase mb-4">2. How We Use Your Information</h2>
              <p className="text-foreground/80 leading-relaxed mb-3">We use the information we collect to:</p>
              <ul className="space-y-2 ml-4">
                {[
                  "Process your membership registration and payments",
                  "Provide, maintain, and improve our services",
                  "Send you training schedules, class updates, and promotional offers",
                  "Personalize your fitness experience and recommend appropriate programs",
                  "Respond to your comments, questions, and customer service requests",
                  "Monitor and analyze trends, usage, and activities at our facility",
                  "Detect, investigate, and prevent security incidents",
                ].map((item, i) => (
                  <li key={i} className="flex gap-2 text-foreground/80">
                    <span className="text-primary mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-oswald text-2xl font-bold uppercase mb-4">3. Information Sharing</h2>
              <p className="text-foreground/80 leading-relaxed mb-3">
                We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except in the following circumstances:
              </p>
              <ul className="space-y-2 ml-4">
                {[
                  "With service providers who assist us in operating our facility and services",
                  "To comply with legal obligations or respond to lawful requests",
                  "To protect the rights, property, or safety of Titan Fitness, our members, or others",
                  "In connection with a merger, acquisition, or sale of assets",
                ].map((item, i) => (
                  <li key={i} className="flex gap-2 text-foreground/80">
                    <span className="text-primary mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-oswald text-2xl font-bold uppercase mb-4">4. Data Security</h2>
              <p className="text-foreground/80 leading-relaxed">
                We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. This includes encryption of sensitive data, regular security audits, and restricted access to personal information.
              </p>
            </div>

            <div>
              <h2 className="font-oswald text-2xl font-bold uppercase mb-4">5. Cookies & Tracking</h2>
              <p className="text-foreground/80 leading-relaxed">
                Our website uses cookies and similar tracking technologies to enhance your browsing experience, analyze site traffic, and understand where our visitors come from. You can control cookie preferences through your browser settings.
              </p>
            </div>

            <div>
              <h2 className="font-oswald text-2xl font-bold uppercase mb-4">6. Your Rights</h2>
              <p className="text-foreground/80 leading-relaxed mb-3">You have the right to:</p>
              <ul className="space-y-2 ml-4">
                {[
                  "Access the personal information we hold about you",
                  "Request correction of inaccurate information",
                  "Request deletion of your personal information",
                  "Opt out of marketing communications at any time",
                  "Lodge a complaint with a data protection authority",
                ].map((item, i) => (
                  <li key={i} className="flex gap-2 text-foreground/80">
                    <span className="text-primary mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-oswald text-2xl font-bold uppercase mb-4">7. Contact Us</h2>
              <p className="text-foreground/80 leading-relaxed">
                If you have any questions about this Privacy Policy, please contact us at{" "}
                <a href="mailto:privacy@titanfitness.com" className="text-primary hover:underline">privacy@titanfitness.com</a>{" "}
                or visit us at 123 Fitness Avenue, Gym City, GC 10001.
              </p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  </div>
);

export default PrivacyPolicy;
