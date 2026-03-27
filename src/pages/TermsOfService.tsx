import AnimatedSection from "@/components/AnimatedSection";
import heroImg from "@/assets/hero-gym.jpg";

const TermsOfService = () => (
  <div>
    <section className="relative h-[40vh] flex items-center justify-center">
      <img src={heroImg} alt="Terms of Service" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
      <div className="hero-overlay absolute inset-0" />
      <div className="relative z-10 text-center px-4">
        <AnimatedSection>
          <h1 className="section-title">Terms of <span className="text-gradient-red">Service</span></h1>
        </AnimatedSection>
      </div>
    </section>

    <section className="section-padding bg-background">
      <div className="container mx-auto max-w-3xl">
        <AnimatedSection>
          <p className="text-muted-foreground text-sm mb-8">Last updated: March 1, 2026</p>

          <div className="space-y-8">
            <div>
              <h2 className="font-oswald text-2xl font-bold uppercase mb-4">1. Membership Agreement</h2>
              <p className="text-foreground/80 leading-relaxed">
                By signing up for a membership at Titan Fitness Club, you agree to these Terms of Service. Memberships are available in monthly, quarterly, and annual plans. Each membership grants access to our facilities during operating hours and includes the amenities specified in your chosen plan.
              </p>
            </div>

            <div>
              <h2 className="font-oswald text-2xl font-bold uppercase mb-4">2. Membership Fees & Payment</h2>
              <p className="text-foreground/80 leading-relaxed mb-3">
                Membership fees are due at the beginning of each billing cycle. We accept credit cards, debit cards, and bank transfers. All fees are non-refundable unless otherwise stated.
              </p>
              <ul className="space-y-2 ml-4">
                {[
                  "Late payments may result in temporary suspension of membership privileges",
                  "Prices may be adjusted with 30 days written notice",
                  "Promotional rates are subject to specific terms and conditions",
                  "Personal training sessions must be used within the purchased package period",
                ].map((item, i) => (
                  <li key={i} className="flex gap-2 text-foreground/80">
                    <span className="text-primary mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-oswald text-2xl font-bold uppercase mb-4">3. Facility Rules</h2>
              <p className="text-foreground/80 leading-relaxed mb-3">All members must adhere to the following rules:</p>
              <ul className="space-y-2 ml-4">
                {[
                  "Proper athletic attire and closed-toe shoes are required at all times",
                  "Wipe down all equipment after use with provided sanitizing supplies",
                  "Return weights and equipment to their designated storage areas",
                  "No photography or recording of other members without their consent",
                  "No personal training of other members unless you are a Titan-certified trainer",
                  "Locker rooms must be kept clean; personal belongings must be stored in lockers",
                  "Children under 16 are not permitted in the weight room or cardio area",
                ].map((item, i) => (
                  <li key={i} className="flex gap-2 text-foreground/80">
                    <span className="text-primary mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-oswald text-2xl font-bold uppercase mb-4">4. Health & Safety</h2>
              <p className="text-foreground/80 leading-relaxed">
                Members acknowledge that physical exercise involves inherent risks. You are responsible for consulting with a healthcare professional before beginning any exercise program. Titan Fitness Club is not liable for injuries resulting from improper use of equipment, failure to follow safety guidelines, or pre-existing medical conditions. A health waiver must be signed before using our facilities.
              </p>
            </div>

            <div>
              <h2 className="font-oswald text-2xl font-bold uppercase mb-4">5. Cancellation & Refund Policy</h2>
              <p className="text-foreground/80 leading-relaxed mb-3">
                Memberships can be cancelled with the following terms:
              </p>
              <ul className="space-y-2 ml-4">
                {[
                  "Monthly memberships: 30 days written notice required",
                  "Annual memberships: may be cancelled with a cancellation fee equal to 2 months' dues",
                  "Freeze option: memberships can be frozen for up to 3 months per year with valid reason",
                  "Refunds are processed within 14 business days of approved cancellation",
                ].map((item, i) => (
                  <li key={i} className="flex gap-2 text-foreground/80">
                    <span className="text-primary mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-oswald text-2xl font-bold uppercase mb-4">6. Code of Conduct</h2>
              <p className="text-foreground/80 leading-relaxed">
                Titan Fitness Club is committed to providing a safe, respectful, and inclusive environment. Harassment, discrimination, aggressive behavior, or any conduct that makes other members uncomfortable will result in immediate membership termination without refund. We have zero tolerance for bullying or intimidation.
              </p>
            </div>

            <div>
              <h2 className="font-oswald text-2xl font-bold uppercase mb-4">7. Intellectual Property</h2>
              <p className="text-foreground/80 leading-relaxed">
                All content on our website, including text, graphics, logos, images, and training programs, is the property of Titan Fitness Club and is protected by copyright laws. You may not reproduce, distribute, or create derivative works without our written permission.
              </p>
            </div>

            <div>
              <h2 className="font-oswald text-2xl font-bold uppercase mb-4">8. Modifications to Terms</h2>
              <p className="text-foreground/80 leading-relaxed">
                Titan Fitness Club reserves the right to modify these Terms of Service at any time. Members will be notified of significant changes via email or posted notices at the facility. Continued use of our services after changes constitutes acceptance of the updated terms.
              </p>
            </div>

            <div>
              <h2 className="font-oswald text-2xl font-bold uppercase mb-4">9. Contact Us</h2>
              <p className="text-foreground/80 leading-relaxed">
                For questions about these Terms of Service, please contact us at{" "}
                <a href="mailto:legal@titanfitness.com" className="text-primary hover:underline">legal@titanfitness.com</a>{" "}
                or visit us at 123 Fitness Avenue, Gym City, GC 10001.
              </p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  </div>
);

export default TermsOfService;
