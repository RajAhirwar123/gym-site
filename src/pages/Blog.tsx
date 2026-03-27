import { Link } from "react-router-dom";
import AnimatedSection from "@/components/AnimatedSection";
import { Clock, Tag, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/hero-gym.jpg";
import weightImg from "@/assets/weight-training.jpg";
import nutritionImg from "@/assets/nutrition.jpg";
import yogaImg from "@/assets/yoga.jpg";
import cardioImg from "@/assets/cardio.jpg";
import crossfitImg from "@/assets/crossfit.jpg";

const posts = [
  { slug: "10-best-exercises-for-building-core-strength", title: "10 Best Exercises for Building Core Strength", image: weightImg, category: "Workout", date: "Feb 28, 2026", excerpt: "A strong core is the foundation of every great physique. Here are the top exercises every lifter should master." },
  { slug: "the-ultimate-high-protein-meal-prep-guide", title: "The Ultimate High-Protein Meal Prep Guide", image: nutritionImg, category: "Nutrition", date: "Feb 25, 2026", excerpt: "Save time and stay on track with these easy, delicious high-protein meal prep recipes." },
  { slug: "yoga-for-athletes-improve-recovery-flexibility", title: "Yoga for Athletes: Improve Recovery & Flexibility", image: yogaImg, category: "Recovery", date: "Feb 20, 2026", excerpt: "Why top athletes are adding yoga to their training routine and how you can benefit too." },
  { slug: "cardio-vs-weights-which-burns-more-fat", title: "Cardio vs. Weights: Which Burns More Fat?", image: cardioImg, category: "Tips", date: "Feb 15, 2026", excerpt: "The age-old debate settled with science. Find out the optimal approach for fat loss." },
  { slug: "crossfit-for-beginners-getting-started-safely", title: "CrossFit for Beginners: Getting Started Safely", image: crossfitImg, category: "CrossFit", date: "Feb 10, 2026", excerpt: "Everything you need to know before your first CrossFit class. Safety tips and expectations." },
  { slug: "how-to-stay-motivated-during-winter", title: "How to Stay Motivated During Winter", image: heroImg, category: "Motivation", date: "Feb 5, 2026", excerpt: "Don't let the cold stop your progress. Here are proven strategies to stay consistent year-round." },
];

const Blog = () => (
  <div>
    <section className="relative h-[50vh] flex items-center justify-center">
      <img src={heroImg} alt="Blog" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
      <div className="hero-overlay absolute inset-0" />
      <div className="relative z-10 text-center px-4">
        <AnimatedSection>
          <p className="text-primary font-semibold uppercase tracking-widest text-sm mb-3">Latest Articles</p>
          <h1 className="section-title">Fitness <span className="text-gradient-red">Blog</span></h1>
        </AnimatedSection>
      </div>
    </section>

    <section className="section-padding bg-background">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((p, i) => (
            <AnimatedSection key={i} delay={i * 0.08}>
              <Link to={`/blog/${p.slug}`} className="block h-full">
                <article className="glass-card overflow-hidden hover-lift group cursor-pointer h-full flex flex-col">
                  <div className="h-48 overflow-hidden">
                    <img src={p.image} alt={p.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                      <span className="flex items-center gap-1"><Tag className="h-3 w-3 text-primary" />{p.category}</span>
                      <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{p.date}</span>
                    </div>
                    <h3 className="font-oswald text-lg font-bold uppercase mb-2 group-hover:text-primary transition-colors">{p.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed flex-1">{p.excerpt}</p>
                    <Button variant="link" className="p-0 mt-4 text-primary font-oswald uppercase tracking-wider text-sm self-start">
                      Read More <ArrowRight className="ml-1 h-3 w-3" />
                    </Button>
                  </div>
                </article>
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default Blog;
