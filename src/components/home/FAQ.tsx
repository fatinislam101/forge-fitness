
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Do I need previous gym experience?",
    answer:
      "Not at all. Our programs are designed for beginners as well as experienced individuals. Your training plan will match your current fitness level.",
  },
  {
    question: "How does online coaching work?",
    answer:
      "You receive a personalized training plan, progress guidance, and regular check-ins. You can train from your preferred location.",
  },
  {
    question: "How long before I see results?",
    answer:
      "Results depend on your starting point, consistency, nutrition, and goals. We focus on sustainable progress rather than unrealistic promises.",
  },
  {
    question: "Can I change my training plan?",
    answer:
      "Yes. Your plan can be adjusted as your fitness level, schedule, and goals change.",
  },
  {
    question: "How do I get started?",
    answer:
      "Send an inquiry through the contact form. We'll discuss your goals and help you choose a suitable coaching plan.",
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
              GOT QUESTIONS?
            </p>

            <h2 className="font-heading text-4xl font-bold uppercase leading-tight text-[#F5F5F0] md:text-6xl">
              QUESTIONS
              <br />
              <span className="text-[#C6FF4D]">ANSWERED.</span>
            </h2>

            <p className="mt-6 max-w-sm text-sm leading-7 text-[#A1A1A1]">
              Everything you need to know before starting your fitness journey.
              Can't find your answer? Get in touch with us.
            </p>

            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#C6FF4D] transition hover:gap-4"
            >
              CONTACT US <span>↗</span>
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
                    className="flex w-full items-center justify-between gap-5 py-6 text-left"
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
