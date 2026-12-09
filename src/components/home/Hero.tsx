import { ArrowUpRight, Play } from "lucide-react";

function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#101010] pt-20"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_45%,rgba(198,255,77,0.09),transparent_45%)]" />

      {/* Content */}
      <div className="container relative z-10 grid items-center gap-12 py-20 lg:grid-cols-2">
        <div>
          <p className="mb-6 flex items-center gap-3 text-xs font-semibold tracking-[0.3em] text-[#C6FF4D]">
            <span className="h-px w-10 bg-[#C6FF4D]" />
            PREMIUM PERSONAL TRAINING
          </p>

          <h1 className="max-w-3xl font-heading text-6xl font-bold uppercase leading-[0.95] tracking-tight text-[#F5F5F0] md:text-7xl xl:text-8xl">
            BUILD YOUR
            <br />
            <span className="text-[#C6FF4D]">STRONGEST</span>
            <br />
            SELF.
          </h1>

          <p className="mt-8 max-w-lg text-base leading-8 text-[#A1A1A1]">
            Training built around you. Expert coaching, structured programs,
            and a smarter approach to lasting results.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-3 bg-[#C6FF4D] px-7 py-4 text-sm font-bold text-black transition hover:bg-white"
            >
              <span style={{ color: "#101010" }}>START YOUR JOURNEY</span>
              <ArrowUpRight size={18} color="#101010" />
            

            </a>

            <a
              href="#programs"
              className="inline-flex items-center gap-3 border border-white/20 px-7 py-4 text-sm font-semibold text-[#F5F5F0] transition hover:border-[#C6FF4D] hover:text-[#C6FF4D]"
            >
              <Play size={16} />
              EXPLORE PROGRAMS
            </a>
          </div>

          <div className="mt-16 flex gap-10 border-t border-white/10 pt-8">
            <div>
              <p className="font-heading text-3xl font-bold text-[#F5F5F0]">
                500<span className="text-[#C6FF4D]">+</span>
              </p>
              <p className="mt-2 text-xs tracking-wider text-[#A1A1A1]">
                CLIENTS TRANSFORMED
              </p>
            </div>

            <div>
              <p className="font-heading text-3xl font-bold text-[#F5F5F0]">
                10<span className="text-[#C6FF4D]">+</span>
              </p>
              <p className="mt-2 text-xs tracking-wider text-[#A1A1A1]">
                YEARS EXPERIENCE
              </p>
            </div>
          </div>
        </div>

        {/* Hero Fitness Image */}
<div className="relative min-h-[400px] w-full overflow-hidden lg:min-h-[560px]">
  <img
    src="https://images.unsplash.com/photo-1625151936268-e1ffba534f20?auto=format&fit=crop&w=1200&q=85"
    alt="Athlete training in a dark gym"
    className="absolute inset-0 h-full w-full object-cover object-center brightness-75 contrast-110"
  />

  <div className="absolute inset-0 bg-gradient-to-t from-[#101010] via-[#101010]/20 to-black/40" />

  <div className="absolute bottom-8 left-8 right-8 border-l-2 border-[#C6FF4D] bg-[#101010]/90 p-6">
    <p className="text-xs tracking-[0.25em] text-[#C6FF4D]">
      THE FORGE METHOD
    </p>
    <p className="mt-2 font-heading text-2xl font-bold text-[#F5F5F0]">
      DISCIPLINE. CONSISTENCY. RESULTS.
    </p>
  </div>
</div>
      </div>
    </section>
  );
}

export default Hero;