
import { ArrowUpRight } from "lucide-react";

const transformations = [
  {
    number: "01",
    result: "12 WEEKS",
    title: "STRENGTH REDEFINED",
    description:
      "A sample strength program focused on building consistency, improving technique, and developing performance.",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=85",
  },
  {
    number: "02",
    result: "16 WEEKS",
    title: "A STRONGER LIFESTYLE",
    description:
      "An illustrative coaching concept designed around fitness, confidence, and sustainable everyday habits.",
    image:
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=85",
  },
  {
    number: "03",
    result: "20 WEEKS",
    title: "BUILT THROUGH DISCIPLINE",
    description:
      "A sample training journey demonstrating how structured workouts and consistency can be presented.",
    image:
      "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?auto=format&fit=crop&w=900&q=85",
  },
];

function Transformations() {
  return (
    <section id="transformations" className="section-padding bg-[#171717]">
      <div className="container">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-5 flex items-center gap-3 text-xs font-bold tracking-[0.3em] text-[#C6FF4D]">
              <span className="h-px w-10 bg-[#C6FF4D]" />
              SAMPLE TRAINING SHOWCASE
            </p>

            <h2 className="font-heading text-4xl font-bold uppercase leading-tight text-[#F5F5F0] md:text-6xl">
              PROGRAMS BUILT
              <br />
              <span className="text-[#C6FF4D]">FOR PROGRESS.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-[#A1A1A1]">
            Explore sample training programs and fitness content.
            These images and examples are illustrative website content,
            not verified client transformations or results.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {transformations.map((item) => (
            <article
              key={item.number}
              className="group overflow-hidden border border-white/10 bg-[#101010]"
            >
              <div className="relative h-[340px] overflow-hidden">
                <img
                  src={item.image}
                  alt="Illustrative fitness training photograph"
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                <span className="absolute bottom-5 left-6 bg-[#C6FF4D] px-4 py-2 text-xs font-bold text-[#101010]">
                  {item.result}
                </span>
              </div>

              <div className="p-7">
                <div className="flex items-center justify-between">
                  <p className="text-xs tracking-[0.2em] text-[#C6FF4D]">
                    / {item.number}
                  </p>

                  <span className="bg-[#C6FF4D] px-3 py-1 text-[10px] font-bold tracking-wider text-[#101010]">
                    SAMPLE CONCEPT
                  </span>
                </div>

                <h3 className="mt-4 font-heading text-xl font-bold text-[#F5F5F0]">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#A1A1A1]">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-10 md:flex-row md:items-center">
          <div>
            <h3 className="font-heading text-2xl font-bold text-[#F5F5F0]">
              YOUR TRANSFORMATION STARTS HERE.
            </h3>

            <p className="mt-2 text-sm text-[#A1A1A1]">
              Take the first step toward your strongest self.
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-3 bg-[#C6FF4D] px-7 py-4 text-sm font-bold text-[#101010] transition hover:bg-white"
          >
            <span style={{ color: "#101010" }}>START YOUR JOURNEY</span>
            <ArrowUpRight size={18} color="#101010" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Transformations;
