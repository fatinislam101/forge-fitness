
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Do I need previous gym experience?",
    answer:
      "Sample answer: Training options can be designed for beginners as well as experienced individuals. A trainer can customize the program according to each client's fitness level.",
  },
  {
    question: "How does online coaching work?",
    answer:
      "Sample answer: Online coaching may include personalized workout plans, progress guidance, and regular check-ins. The exact service depends on the trainer's coaching package.",
  },
  {
    question: "How long before I see results?",
    answer:
      "Progress varies depending on your starting point, consistency, nutrition, recovery, and goals. A responsible coaching program should focus on sustainable progress rather than guaranteed results.",
  },
  {
    question: "Can I change my training plan?",
    answer:
      "Sample answer: Training plans can be adjusted according to a client's progress, schedule, and changing goals. The trainer should define the adjustment policy.",
  },
  {
    question: "How do I get started?",
    answer:
      "Use the contact form to send an inquiry. The trainer can then discuss your goals, available services, and suitable coaching options.",
  },
];

function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section className="section-padding bg-[#101010]">
      <div className="container">
        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            <p className="mb-5 flex items-center gap-3 text-xs font-bold tracking-[0.3em] text-[#C6FF4D]">
              <span className="h-px w-10 bg-[#C6FF4D]" />
              SAMPLE FAQ
            </p>

            <h2 className="font-heading text-4xl font-bold uppercase leading-tight text-[#F5F5F0] md:text-6xl">
              QUESTIONS
              <br />
              <span className="text-[#C6FF4D]">ANSWERED.</span>
            </h2>

            <p className="mt-6 max-w-sm text-sm leading-7 text-[#A1A1A1]">
              Example frequently asked questions for a fitness coaching
              website. Answers can be customized to reflect the actual
              trainer's services and policies.
            </p>

            <a
              href="#contact"
              className="mt-8 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#C6FF4D] transition hover:gap-4"
            >
              SEND AN INQUIRY <span>↗</span>
            </a>
          </div>

          <div className="border-t border-white/10">
            {faqs.map((faq, index) => {
              const isOpen = activeIndex === index;

              return (
                <div key={faq.question} className="border-b border-white/10">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(isOpen ? null : index)
                    }
                    aria-expanded={isOpen}
                    className="flex min-h-14 w-full items-center justify-between gap-5 py-7 text-left"
                  >
                    <span className="text-sm font-semibold text-[#F5F5F0] md:text-base">
                      {faq.question}
                    </span>

                    <ChevronDown
                      size={20}
                      className={`shrink-0 text-[#C6FF4D] transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <p className="max-w-xl pb-6 text-sm leading-7 text-[#A1A1A1]">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default FAQ;
