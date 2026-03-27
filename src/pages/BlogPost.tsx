import { useParams, Link } from "react-router-dom";
import AnimatedSection from "@/components/AnimatedSection";
import { Clock, Tag, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/hero-gym.jpg";
import weightImg from "@/assets/weight-training.jpg";
import nutritionImg from "@/assets/nutrition.jpg";
import yogaImg from "@/assets/yoga.jpg";
import cardioImg from "@/assets/cardio.jpg";
import crossfitImg from "@/assets/crossfit.jpg";

const posts = [
  {
    slug: "10-best-exercises-for-building-core-strength",
    title: "10 Best Exercises for Building Core Strength",
    image: weightImg,
    category: "Workout",
    date: "Feb 28, 2026",
    excerpt: "A strong core is the foundation of every great physique. Here are the top exercises every lifter should master.",
    content: `A strong core is the foundation of every great physique and functional movement. Whether you're a beginner or an advanced athlete, these exercises will help you build a rock-solid midsection.

## 1. Plank
The plank is the king of core exercises. Hold a straight-arm or forearm plank for 30–60 seconds. Focus on keeping your body in a straight line from head to heels.

## 2. Dead Bug
Lie on your back with arms extended toward the ceiling and knees bent at 90 degrees. Slowly extend opposite arm and leg while keeping your lower back pressed to the floor.

## 3. Hanging Leg Raises
Hang from a pull-up bar and raise your legs to a 90-degree angle. This targets the lower abs intensely.

## 4. Russian Twists
Sit on the floor, lean back slightly, and rotate your torso side to side. Add a weight plate or medicine ball for extra resistance.

## 5. Ab Wheel Rollouts
Using an ab wheel, roll forward from a kneeling position while maintaining a tight core. This exercise builds incredible anterior core strength.

## 6. Pallof Press
Using a cable machine or resistance band, press your hands straight out from your chest while resisting rotation. This anti-rotation exercise builds functional core stability.

## 7. Mountain Climbers
Start in a push-up position and drive your knees toward your chest alternately at a fast pace. Great for core endurance and cardio.

## 8. Bird Dog
From all fours, extend your right arm and left leg simultaneously, then switch. This improves core stability and balance.

## 9. Cable Woodchops
Using a cable machine, perform a chopping motion from high to low (or low to high). This builds rotational core strength.

## 10. Hollow Body Hold
Lie on your back and lift your shoulders and legs off the ground, creating a "hollow" position. Hold for 20–40 seconds. This is a gymnast favorite for building core tension.

### Programming Tips
- Train your core 3–4 times per week
- Mix anti-extension, anti-rotation, and flexion exercises
- Progress by adding time, reps, or resistance
- Always prioritize form over speed

A strong core will improve your squat, deadlift, and every other compound movement. Make it a priority in your training!`,
  },
  {
    slug: "the-ultimate-high-protein-meal-prep-guide",
    title: "The Ultimate High-Protein Meal Prep Guide",
    image: nutritionImg,
    category: "Nutrition",
    date: "Feb 25, 2026",
    excerpt: "Save time and stay on track with these easy, delicious high-protein meal prep recipes.",
    content: `Meal prepping is the secret weapon of anyone serious about their fitness goals. Here's your ultimate guide to high-protein meal prep that's both delicious and efficient.

## Why Meal Prep?
- **Saves time** during busy weekdays
- **Controls portions** and macros precisely
- **Saves money** by reducing takeout spending
- **Reduces decision fatigue** — your meals are ready to go

## Essential High-Protein Foods
- Chicken breast (31g protein per 100g)
- Greek yogurt (10g protein per 100g)
- Eggs (6g protein per egg)
- Lean ground turkey (27g protein per 100g)
- Salmon (25g protein per 100g)
- Cottage cheese (11g protein per 100g)

## Sample Meal Prep Plan

### Breakfast: Overnight Protein Oats
Mix 1 cup oats, 1 scoop protein powder, 1 cup Greek yogurt, and 1 cup almond milk. Refrigerate overnight. Top with berries in the morning. **~45g protein per serving.**

### Lunch: Chicken & Quinoa Bowl
Grill 500g chicken breast seasoned with paprika and garlic. Cook 2 cups quinoa. Roast broccoli, bell peppers, and sweet potato. Divide into 4 containers. **~40g protein per serving.**

### Dinner: Turkey Meatballs with Rice
Mix ground turkey with breadcrumbs, egg, and Italian seasoning. Bake at 200°C for 20 minutes. Serve with brown rice and steamed vegetables. **~38g protein per serving.**

### Snacks
- Hard-boiled eggs (prep 12 at once)
- Protein shake with banana
- Cottage cheese with pineapple

## Meal Prep Tips
1. **Invest in quality containers** — glass containers last longer
2. **Prep on Sundays** for the entire week
3. **Batch cook proteins** — grill all your chicken at once
4. **Use a food scale** for accurate portions
5. **Freeze half** if prepping for more than 4 days

Stay consistent with your meal prep, and you'll see dramatic improvements in your physique and energy levels!`,
  },
  {
    slug: "yoga-for-athletes-improve-recovery-flexibility",
    title: "Yoga for Athletes: Improve Recovery & Flexibility",
    image: yogaImg,
    category: "Recovery",
    date: "Feb 20, 2026",
    excerpt: "Why top athletes are adding yoga to their training routine and how you can benefit too.",
    content: `More and more elite athletes are incorporating yoga into their training regimen — and for good reason. Yoga can dramatically improve your recovery, flexibility, and overall performance.

## Benefits of Yoga for Athletes

### 1. Improved Flexibility
Tight muscles limit your range of motion and increase injury risk. Regular yoga practice gradually lengthens muscles and increases joint mobility.

### 2. Faster Recovery
Yoga promotes blood flow to muscles, helping deliver nutrients and remove waste products faster. This means less soreness and quicker recovery between workouts.

### 3. Better Breathing
Pranayama (breath work) in yoga teaches you to control your breathing, which improves endurance and helps manage stress during competition.

### 4. Injury Prevention
By addressing muscle imbalances and improving flexibility, yoga reduces the risk of common sports injuries like strains, sprains, and overuse injuries.

### 5. Mental Focus
The meditation component of yoga improves concentration and mental clarity — invaluable during competition.

## Best Yoga Poses for Athletes

- **Downward Dog** — stretches hamstrings, calves, and shoulders
- **Pigeon Pose** — opens hip flexors (crucial for runners and cyclists)
- **Warrior II** — builds leg strength and hip flexibility
- **Child's Pose** — gentle back stretch and relaxation
- **Cat-Cow** — spinal mobility and core activation
- **Supine Twist** — releases lower back tension

## How to Start
- Begin with 2–3 sessions per week, 20–30 minutes each
- Focus on poses that target your tightest areas
- Don't force flexibility — let it come naturally
- Consider a yoga class specifically designed for athletes

At Titan Fitness, our yoga classes are tailored for athletes of all levels. Join us and experience the difference yoga can make in your performance!`,
  },
  {
    slug: "cardio-vs-weights-which-burns-more-fat",
    title: "Cardio vs. Weights: Which Burns More Fat?",
    image: cardioImg,
    category: "Tips",
    date: "Feb 15, 2026",
    excerpt: "The age-old debate settled with science. Find out the optimal approach for fat loss.",
    content: `It's the fitness debate that never ends: should you focus on cardio or weight training for fat loss? Let's look at what the science actually says.

## Cardio for Fat Loss

### Pros
- Burns more calories per session (especially high-intensity cardio)
- Improves cardiovascular health
- Can be done without equipment (running, walking)
- Great for beginners

### Cons
- Calorie burn stops shortly after you finish
- Can lead to muscle loss if overdone
- Body adapts over time, requiring more volume

## Weight Training for Fat Loss

### Pros
- Builds muscle, which increases your resting metabolic rate
- "Afterburn effect" (EPOC) — you continue burning calories for hours after training
- Preserves muscle mass during a calorie deficit
- Improves body composition (you look leaner even at the same weight)

### Cons
- Burns fewer calories during the actual session
- Requires more knowledge of proper form
- Needs equipment or gym access

## What the Research Says

A 2019 study in the Journal of Strength and Conditioning Research found that combining both cardio and resistance training produced the greatest fat loss results compared to either method alone.

**Key findings:**
- Resistance training alone preserved more muscle mass
- Cardio alone burned more total calories during exercise
- The combination group lost the most fat while maintaining muscle

## The Optimal Approach

**For maximum fat loss, do both.** Here's a practical split:

- **3–4 days of weight training** (full body or upper/lower split)
- **2–3 days of cardio** (mix of HIIT and steady-state)
- **Daily walks** (10,000 steps — the most underrated fat loss tool)

Remember: you can't out-train a bad diet. Nutrition accounts for roughly 70–80% of your fat loss results. Combine smart training with proper nutrition for the best results.`,
  },
  {
    slug: "crossfit-for-beginners-getting-started-safely",
    title: "CrossFit for Beginners: Getting Started Safely",
    image: crossfitImg,
    category: "CrossFit",
    date: "Feb 10, 2026",
    excerpt: "Everything you need to know before your first CrossFit class. Safety tips and expectations.",
    content: `CrossFit can be intimidating for newcomers, but with the right approach, it's one of the most effective and community-driven fitness programs out there. Here's your complete beginner's guide.

## What is CrossFit?

CrossFit is a high-intensity fitness program that combines elements of weightlifting, cardio, and gymnastics. Workouts (called "WODs" — Workouts of the Day) are constantly varied to challenge your body in new ways.

## What to Expect in Your First Class

1. **Warm-up** (10–15 min): Dynamic stretching and light cardio
2. **Skill/Strength Work** (15–20 min): Technique practice on the day's movements
3. **WOD** (10–20 min): The main workout, which is timed or scored
4. **Cool-down** (5–10 min): Stretching and mobility work

## Essential Tips for Beginners

### 1. Start with an On-Ramp Program
Most CrossFit gyms offer beginner programs that teach fundamental movements before you join regular classes. Take advantage of this!

### 2. Check Your Ego at the Door
Everyone starts somewhere. Scale movements to your current fitness level — there's no shame in using lighter weights or modifying exercises.

### 3. Focus on Form First
Proper technique is everything. Master the basics before adding weight:
- **Air Squat** → Front Squat → Overhead Squat
- **Push-up** → Handstand Push-up
- **Ring Row** → Pull-up → Muscle-up

### 4. Listen to Your Body
Soreness is normal. Sharp pain is not. Learn the difference and communicate with your coach.

### 5. Nutrition Matters
CrossFit is demanding. Fuel your body with adequate protein, carbs, and fats. Don't try CrossFit on a very low-calorie diet.

## Common CrossFit Movements to Learn

- **Deadlift** — fundamental hip hinge pattern
- **Clean & Jerk** — Olympic lift combining power and coordination
- **Box Jumps** — explosive lower body power
- **Burpees** — full-body conditioning
- **Rowing** — low-impact cardio
- **Wall Balls** — squat + press combination

## Safety Checklist
✅ Always warm up properly
✅ Use appropriate weight for your skill level
✅ Maintain proper form throughout the WOD
✅ Stay hydrated
✅ Rest when needed — recovery is part of training
✅ Work with a certified CrossFit coach

At Titan Fitness, our CrossFit program is designed to welcome beginners while challenging experienced athletes. Come try a free class and see what you're capable of!`,
  },
  {
    slug: "how-to-stay-motivated-during-winter",
    title: "How to Stay Motivated During Winter",
    image: heroImg,
    category: "Motivation",
    date: "Feb 5, 2026",
    excerpt: "Don't let the cold stop your progress. Here are proven strategies to stay consistent year-round.",
    content: `Winter is the ultimate test of fitness commitment. Shorter days, cold weather, and holiday temptations can derail even the most dedicated gym-goer. Here's how to stay on track.

## Why Winter Motivation Drops

- **Less sunlight** affects serotonin levels and mood
- **Cold weather** makes leaving the house harder
- **Holiday season** brings food temptations and schedule disruptions
- **More layers** hide your physique, reducing visual motivation

## 10 Strategies to Stay Motivated

### 1. Set a Winter-Specific Goal
Don't just "maintain" — set an exciting goal for winter. Whether it's hitting a new PR, mastering a skill, or completing a challenge, having something to work toward keeps you focused.

### 2. Prep Your Gym Bag the Night Before
Remove friction. When your bag is ready by the door, you've eliminated one excuse.

### 3. Find a Workout Partner
Accountability is powerful. You're far less likely to skip when someone is counting on you.

### 4. Adjust Your Schedule
If dark mornings kill your motivation, switch to lunchtime or evening workouts. Be flexible with your timing, not your commitment.

### 5. Warm Up Properly
Cold muscles need more warm-up time. Spend 10–15 minutes on dynamic stretches and light cardio before training.

### 6. Try Something New
Winter is the perfect time to try a new class or training style. CrossFit, yoga, swimming — novelty reignites motivation.

### 7. Track Your Progress
Use a training journal or app. Seeing your progress in black and white is incredibly motivating, especially when motivation is low.

### 8. Reward Consistency
Set up a reward system. After 4 consecutive weeks of hitting your target, treat yourself to something you enjoy (new gym gear, a massage, etc.).

### 9. Optimize Your Nutrition
Winter comfort food is tempting. Focus on warm, nutritious meals — soups, stews with lean protein, oatmeal, and plenty of vegetables.

### 10. Remember Your "Why"
Write down why you started your fitness journey. Read it when motivation dips. Your "why" is your anchor.

## The Bottom Line

The people who make the best progress are the ones who train consistently through every season. Winter is where champions are made. Don't wait for spring — start (or continue) now!

At Titan Fitness, we keep the energy high all year round. Our heated facility, motivating community, and expert trainers make winter workouts something to look forward to.`,
  },
];

const BlogPost = () => {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="section-padding text-center">
        <h1 className="section-title mb-4">Post Not Found</h1>
        <Link to="/blog">
          <Button variant="outline" className="font-oswald uppercase tracking-wider border-primary text-primary hover:bg-primary hover:text-primary-foreground">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Blog
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div>
      <section className="relative h-[50vh] flex items-center justify-center">
        <img src={post.image} alt={post.title} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
        <div className="hero-overlay absolute inset-0" />
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <AnimatedSection>
            <div className="flex items-center justify-center gap-4 text-sm text-foreground/70 mb-4">
              <span className="flex items-center gap-1"><Tag className="h-3 w-3 text-primary" />{post.category}</span>
              <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{post.date}</span>
            </div>
            <h1 className="section-title">{post.title}</h1>
          </AnimatedSection>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container mx-auto max-w-3xl">
          <AnimatedSection>
            <Link to="/blog" className="inline-flex items-center gap-2 text-primary font-oswald uppercase tracking-wider text-sm mb-8 hover:opacity-80 transition-opacity">
              <ArrowLeft className="h-4 w-4" /> Back to Blog
            </Link>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <article className="prose-custom">
              {post.content.split("\n").map((line, i) => {
                if (line.startsWith("### ")) {
                  return <h3 key={i} className="font-oswald text-xl font-bold uppercase mt-8 mb-3">{line.replace("### ", "")}</h3>;
                }
                if (line.startsWith("## ")) {
                  return <h2 key={i} className="font-oswald text-2xl font-bold uppercase mt-10 mb-4 text-gradient-red inline-block">{line.replace("## ", "")}</h2>;
                }
                if (line.startsWith("- **")) {
                  const match = line.match(/- \*\*(.+?)\*\*\s*[—–-]\s*(.*)/);
                  if (match) {
                    return (
                      <div key={i} className="flex gap-2 mb-2 ml-4">
                        <span className="text-primary mt-1">•</span>
                        <p className="text-foreground/80 leading-relaxed"><strong className="text-foreground">{match[1]}</strong> — {match[2]}</p>
                      </div>
                    );
                  }
                  const simpleMatch = line.match(/- \*\*(.+?)\*\*(.*)/);
                  if (simpleMatch) {
                    return (
                      <div key={i} className="flex gap-2 mb-2 ml-4">
                        <span className="text-primary mt-1">•</span>
                        <p className="text-foreground/80 leading-relaxed"><strong className="text-foreground">{simpleMatch[1]}</strong>{simpleMatch[2]}</p>
                      </div>
                    );
                  }
                }
                if (line.startsWith("- ")) {
                  return (
                    <div key={i} className="flex gap-2 mb-2 ml-4">
                      <span className="text-primary mt-1">•</span>
                      <p className="text-foreground/80 leading-relaxed">{line.replace("- ", "")}</p>
                    </div>
                  );
                }
                if (line.startsWith("✅")) {
                  return <p key={i} className="text-foreground/80 leading-relaxed mb-2 ml-4">{line}</p>;
                }
                if (line.trim() === "") {
                  return <div key={i} className="h-3" />;
                }
                return <p key={i} className="text-foreground/80 leading-relaxed mb-3">{line}</p>;
              })}
            </article>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default BlogPost;
