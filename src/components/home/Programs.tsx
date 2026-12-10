
import { ArrowUpRight, Dumbbell, Flame, UserRound } from "lucide-react";

const programs = [
  {
    number: "01",
    icon: Dumbbell,
    title: "STRENGTH & CONDITIONING",
    description:
      "An example program concept focused on building strength, improving endurance, and developing a balanced physique.",
    features: [
      "Progressive strength training",
      "Performance coaching",
      "Mobility development",
    ],
  },
  {
    number: "02",
    icon: Flame,
    title: "FAT LOSS & FITNESS",
    description:
      "A sample coaching package demonstrating how workouts and lifestyle guidance can be presented.",
    features: [
      "Customized workout plans",
      "Progress tracking",
      "Lifestyle guidance",
    ],
  },
  {
    number: "03",
    icon: UserRound,
    title: "PERSONAL TRAINING",
    description:
      "An example one-to-one training service that can be adapted to a trainer's actual coaching approach.",
    features: [
      "One-to-one coaching",
      "Custom training plans",
      "Technique guidance",
    ],
  },
];

function Programs() {
  return (
    <section id="programs" className="section-padding bg-[#101010]">
      <div className="container">
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-5 flex items-center gap-3 text-xs font-bold tracking-[0.3em] text-[#C6FF4D]">
              <span className="h-px w-10 bg-[#C6FF4D]" />
              SAMPLE PROGRAMS
            </p>

            <h2 className="font-heading text-4xl font-bold uppercase leading-tight text-[#F5F5F0] md:text-6xl">
              TRAIN WITH
              <br />
              <span className="text-[#C6FF4D]">PURPOSE.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-[#A1A1A1]">
            Explore example fitness programs designed to demonstrate how a
            gym or personal trainer can showcase services. All offerings
            can be customized for an actual business.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {programs.map((program) => {
            const Icon = program.icon;

            return (
              <article
                key={program.number}
                className="group flex flex-col border border-white/10 bg-[#171717] p-8 transition duration-300 hover:-translate-y-2 hover:border-[#C6FF4D]/60"
              >
                <div className="flex items-center justify-between">
                  <span className="font-heading text-sm text-[#A1A1A1]">
                    / {program.number}
                  </span>

                  <div className="flex h-12 w-12 items-center justify-center bg-[#C6FF4D]">
                    <Icon size={23} color="#101010" />
                  </div>
                </div>

                <h3 className="mt-10 min-h-16 font-heading text-2xl font-bold leading-tight text-[#F5F5F0]">
                  {program.title}
                </h3>

                <p className="mt-5 min-h-24 text-sm leading-7 text-[#A1A1A1]">
                  {program.description}
                </p>

                <ul className="mt-6 space-y-3 border-t border-white/10 pt-6">
                  {program.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-3 text-sm text-[#A1A1A1]"
                    >
                      <span className="h-1.5 w-1.5 bg-[#C6FF4D]" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className="mt-10 flex items-center justify-between border border-[#C6FF4D] px-5 py-4 text-sm font-bold text-[#C6FF4D] transition hover:bg-[#C6FF4D] hover:text-[#101010]"
                >
                  EXPLORE PROGRAM
                  <ArrowUpRight size={18} />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Programs;
