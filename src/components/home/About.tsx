
import { Target, Dumbbell, TrendingUp, ArrowUpRight } from "lucide-react";

const benefits = [
  {
    icon: Target,
    title: "PERSONALIZED TRAINING",
    description:
      "Every program is designed around your goals, fitness level, and lifestyle.",
  },
  {
    icon: Dumbbell,
    title: "EXPERT COACHING",
    description:
      "Get structured guidance, proper technique, and professional support.",
  },
  {
    icon: TrendingUp,
    title: "MEASURABLE RESULTS",
    description:
      "Track your progress and build sustainable habits that last.",
  },
];

function About() {
  return (
    <section id="about" className="section-padding bg-[#171717]">
      <div className="container">
        <div className="grid gap-16 lg:grid-cols-2">

          {/* Introduction */}
          <div>
            <p className="mb-5 flex items-center gap-3 text-xs font-bold tracking-[0.3em] text-[#C6FF4D]">
              <span className="h-px w-10 bg-[#C6FF4D]" />
              ABOUT FORGE
            </p>

            <h2 className="font-heading text-4xl font-bold uppercase leading-tight text-[#F5F5F0] md:text-6xl">
              MORE THAN
              <br />
              JUST A <span className="text-[#C6FF4D]">WORKOUT.</span>
            </h2>

            <p className="mt-8 max-w-lg text-base leading-8 text-[#A1A1A1]">
              At Forge Fitness, we believe real transformation starts with
              discipline. Our approach combines intelligent training,
              personalized coaching, and consistent progress to help you
              become stronger every day.
            </p>

            <p className="mt-5 max-w-lg text-base leading-8 text-[#A1A1A1]">
              Whether you're starting your fitness journey or pushing toward
              your next level, we're here to help you build a stronger version
              of yourself.
            </p>

            <a
              href="#programs"
              className="mt-10 inline-flex items-center gap-3 text-sm font-bold text-[#C6FF4D] transition hover:text-white"
            >
              DISCOVER OUR PROGRAMS
              <ArrowUpRight size={18} />
            </a>
          </div>

          {/* Benefits */}
          <div className="flex flex-col justify-center gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <div
                  key={benefit.title}
                  className="flex gap-6 border-b border-white/10 pb-8"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center bg-[#C6FF4D]">
                    <Icon size={25} color="#101010" />
                  </div>

                  <div>
                    <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#C6FF4D]">
                      0{index + 1}
                    </p>

                    <h3 className="font-heading text-xl font-bold text-[#F5F5F0]">
                      {benefit.title}
                    </h3>

                    <p className="mt-3 max-w-md text-sm leading-7 text-[#A1A1A1]">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;
