
import { ArrowUpRight, MessageCircle, Mail, AtSign } from "lucide-react";

function Contact() {
  const whatsappNumber = "8801XXXXXXXXX"; // Replace with the trainer's WhatsApp number

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const goal = formData.get("goal");
    const message = formData.get("message");

    const whatsappMessage = `Hello! I want to book a consultation.

Name: ${name}
Email: ${email}
Fitness Goal: ${goal}
Message: ${message}`;

    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contact" className="section-padding bg-[#171717]">
      <div className="container">
        <div className="grid gap-16 lg:grid-cols-2">
          {/* Left content */}
          <div>
            <p className="mb-5 flex items-center gap-3 text-xs font-bold tracking-[0.3em] text-[#C6FF4D]">
              <span className="h-px w-10 bg-[#C6FF4D]" />
              TAKE THE FIRST STEP
            </p>

            <h2 className="font-heading text-4xl font-bold uppercase leading-tight text-[#F5F5F0] md:text-6xl">
              YOUR NEXT
              <br />
              CHAPTER
              <br />
              <span className="text-[#C6FF4D]">STARTS HERE.</span>
            </h2>

            <p className="mt-7 max-w-md text-sm leading-7 text-[#A1A1A1]">
              Ready to build a stronger version of yourself? Tell us about
              your goals and let's create a training plan that works for you.
            </p>

            <div className="mt-10 space-y-6">
              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4"
              >
                <div className="flex h-12 w-12 items-center justify-center bg-[#C6FF4D] text-[#101010]">
                  <MessageCircle size={21} />
                </div>
                <div>
                  <p className="text-xs text-[#A1A1A1]">WHATSAPP</p>
                  <p className="mt-1 text-sm font-semibold text-[#F5F5F0]">
                    Start a conversation
                  </p>
                </div>
              </a>

              <a
                href="mailto:hello@forgefitness.com"
                className="flex items-center gap-4"
              >
                <div className="flex h-12 w-12 items-center justify-center bg-[#C6FF4D] text-[#101010]">
                  <Mail size={21} />
                </div>
                <div>
                  <p className="text-xs text-[#A1A1A1]">EMAIL</p>
                  <p className="mt-1 text-sm font-semibold text-[#F5F5F0]">
                    hello@forgefitness.com
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center bg-[#C6FF4D] text-[#101010]">
                  <AtSign size={21} />
                </div>
                <div>
                  <p className="text-xs text-[#A1A1A1]">INSTAGRAM</p>
                  <p className="mt-1 text-sm font-semibold text-[#F5F5F0]">
                    @forgefitness
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className="border border-white/10 bg-[#1F1F1F] p-6 md:p-10">
            <h3 className="font-heading text-2xl font-bold uppercase text-[#F5F5F0]">
              BOOK YOUR CONSULTATION
            </h3>

            <p className="mt-3 text-sm leading-6 text-[#A1A1A1]">
              Fill out the form and we'll get back to you.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div>
                <label className="mb-2 block text-xs font-semibold text-[#F5F5F0]">
                  YOUR NAME
                </label>
                <input
                  required
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  className="w-full border border-white/10 bg-[#171717] px-4 py-4 text-sm text-white outline-none transition focus:border-[#C6FF4D]"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-[#F5F5F0]">
                  EMAIL ADDRESS
                </label>
                <input
                  required
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  className="w-full border border-white/10 bg-[#171717] px-4 py-4 text-sm text-white outline-none transition focus:border-[#C6FF4D]"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-[#F5F5F0]">
                  YOUR FITNESS GOAL
                </label>
                <select
                  required
                  name="goal"
                  defaultValue=""
                  className="w-full border border-white/10 bg-[#171717] px-4 py-4 text-sm text-[#A1A1A1] outline-none transition focus:border-[#C6FF4D]"
                >
                  <option value="" disabled>
                    Select your goal
                  </option>
                  <option value="Build Muscle">Build Muscle</option>
                  <option value="Lose Fat">Lose Fat</option>
                  <option value="Improve Fitness">Improve Fitness</option>
                  <option value="Personal Training">Personal Training</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-[#F5F5F0]">
                  MESSAGE
                </label>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Tell us about your goals..."
                  className="w-full resize-none border border-white/10 bg-[#171717] px-4 py-4 text-sm text-white outline-none transition focus:border-[#C6FF4D]"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 bg-[#C6FF4D] px-6 py-4 text-sm font-bold text-[#101010] transition hover:bg-white"
              >
                <span style={{ color: "#101010" }}>SEND INQUIRY</span>
                <ArrowUpRight size={18} color="#101010" />
              </button>

              <p className="text-center text-xs text-[#777777]">
                Your information will be used to respond to your inquiry.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
