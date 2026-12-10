
import { Target, Dumbbell, TrendingUp, ArrowUpRight } from "lucide-react";

const benefits = [
  {
    icon: Target,
    title: "PERSONALIZED TRAINING",
    description:
      "Example training plans can be customized around individual goals, fitness levels, and lifestyles.",
  },
  {
    icon: Dumbbell,
    title: "STRUCTURED COACHING",
    description:
      "Demonstrate how a trainer can present workout guidance, technique support, and coaching services.",
  },
  {
    icon: TrendingUp,
    title: "PROGRESS TRACKING",
    description:
      "Showcase ways to communicate fitness goals, monitor progress, and encourage sustainable habits.",
  },
];

function About() {
  return (
    <section id="about" className="section-padding bg-[#171717]">
      <div className="container">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <p className="mb-5 flex items-center gap-3 text-xs font-bold tracking-[0.3em] text-[#C6FF4D]">
              <span className="h-px w-10 bg-[#C6FF4D]" />
              ABOUT THIS DEMO
            </p>

            <h2 className="font-heading text-4xl font-bold uppercase leading-tight text-[#F5F5F0] md:text-6xl">
              MORE THAN
              <br />
              JUST A <span className="text-[#C6FF4D]">WORKOUT.</span>
            </h2>

            <p className="mt-8 max-w-lg text-base leading-8 text-[#A1A1A1]">
              Forge Fitness is a sample fitness website concept built to
              demonstrate how a modern personal training brand can present
              its services, coaching philosophy, and fitness programs.
            </p>

            <p className="mt-5 max-w-lg text-base leading-8 text-[#A1A1A1]">
              The content, services, and branding can be customized for an
              actual gym, personal trainer, or online fitness coach.
            </p>

            <a
              href="#programs"
              className="mt-10 inline-flex items-center gap-3 text-sm font-bold text-[#C6FF4D] transition hover:text-white"
            >
              EXPLORE SAMPLE PROGRAMS
              <ArrowUpRight size={18} />
            </a>
          </div>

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
