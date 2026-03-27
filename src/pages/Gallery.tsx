import AnimatedSection from "@/components/AnimatedSection";
import heroImg from "@/assets/hero-gym.jpg";
import weightImg from "@/assets/weight-training.jpg";
import personalImg from "@/assets/personal-training.jpg";
import crossfitImg from "@/assets/crossfit.jpg";
import cardioImg from "@/assets/cardio.jpg";
import yogaImg from "@/assets/yoga.jpg";
import zumbaImg from "@/assets/zumba.jpg";
import gymInterior from "@/assets/gym-interior.jpg";

const images = [
  { src: gymInterior, label: "Gym Floor", span: "col-span-2 row-span-2" },
  { src: weightImg, label: "Weight Area", span: "" },
  { src: crossfitImg, label: "CrossFit Zone", span: "" },
  { src: cardioImg, label: "Cardio Section", span: "col-span-2" },
  { src: personalImg, label: "Personal Training", span: "" },
  { src: yogaImg, label: "Yoga Studio", span: "" },
  { src: zumbaImg, label: "Zumba Class", span: "" },
  { src: heroImg, label: "Training Floor", span: "" },
];

const Gallery = () => (
  <div>
    <section className="relative h-[50vh] flex items-center justify-center">
      <img src={heroImg} alt="Gallery" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
      <div className="hero-overlay absolute inset-0" />
      <div className="relative z-10 text-center px-4">
        <AnimatedSection>
          <p className="text-primary font-semibold uppercase tracking-widest text-sm mb-3">Our Space</p>
          <h1 className="section-title">Photo <span className="text-gradient-red">Gallery</span></h1>
        </AnimatedSection>
      </div>
    </section>

    <section className="section-padding bg-background">
      <div className="container mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px] md:auto-rows-[250px]">
          {images.map((img, i) => (
            <AnimatedSection key={i} delay={i * 0.05} className={`${img.span} min-h-0`}>
              <div className="relative w-full h-full rounded-lg overflow-hidden group cursor-pointer">
                <img src={img.src} alt={img.label} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="font-oswald text-lg font-bold uppercase">{img.label}</span>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default Gallery;
