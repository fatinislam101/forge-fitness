
import { ArrowUpRight, Check } from "lucide-react";

const plans = [
  {
    name: "STARTER",
    description: "For building a strong foundation.",
    price: "99",
    period: "/ month",
    featured: false,
    features: [
      "Personalized workout plan",
      "Basic nutrition guidance",
      "Monthly progress review",
      "Training resource library",
    ],
  },
  {
    name: "PERFORMANCE",
    description: "For faster, structured progress.",
    price: "179",
    period: "/ month",
    featured: true,
    features: [
      "Everything in Starter",
      "Weekly coaching sessions",
      "Custom nutrition strategy",
      "Weekly progress tracking",
      "Priority coach support",
    ],
  },
  {
    name: "ELITE",
    description: "For complete one-to-one coaching.",
    price: "299",
    period: "/ month",
    featured: false,
    features: [
      "Everything in Performance",
      "One-to-one personal training",
      "Advanced performance tracking",
      "Personalized recovery plan",
      "Direct coach access",
    ],
  },
];

function Pricing() {
  return (
    <section id="pricing" className="section-padding bg-[#101010]">
      <div className="container">
        <div className="mb-16 text-center">
          <p className="mb-5 flex items-center justify-center gap-3 text-xs font-bold tracking-[0.3em] text-[#C6FF4D]">
            <span className="h-px w-10 bg-[#C6FF4D]" />
            SAMPLE COACHING PACKAGES
            <span className="h-px w-10 bg-[#C6FF4D]" />
          </p>

          <h2 className="font-heading text-4xl font-bold uppercase text-[#F5F5F0] md:text-6xl">
            CHOOSE YOUR
            <br />
            <span className="text-[#C6FF4D]">LEVEL.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-[#A1A1A1]">
            Explore example coaching packages designed to demonstrate
            different service levels. Packages and prices can be customized
            to match an actual trainer or gym.
          </p>
        </div>

        <div className="mb-8 border border-[#C6FF4D]/30 bg-[#1F1F1F] p-5 text-center">
          <p className="text-sm font-bold tracking-wider text-[#C6FF4D]">
            DEMONSTRATION PRICING
          </p>
          <p className="mt-2 text-xs leading-6 text-[#A1A1A1]">
            All prices below are fictional USD examples for this website
            template. They are not verified service rates or active offers.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`relative flex flex-col border p-8 transition duration-300 hover:-translate-y-2 ${
                plan.featured
                  ? "border-[#C6FF4D] bg-[#1F1F1F]"
                  : "border-white/10 bg-[#171717]"
              }`}
            >
              {plan.featured && (
                <span className="absolute right-6 top-0 bg-[#C6FF4D] px-4 py-2 text-xs font-bold text-[#101010]">
                  MOST POPULAR
                </span>
              )}

              <div>
                <p className="text-xs font-bold tracking-[0.25em] text-[#C6FF4D]">
                  {plan.name}
                </p>

                <p className="mt-4 min-h-12 text-sm text-[#A1A1A1]">
                  {plan.description}
                </p>

                <div className="mt-8 flex items-end gap-2">
                  <span className="font-heading text-5xl font-bold text-[#F5F5F0]">
                    ${plan.price}
                  </span>
                  <span className="mb-2 text-sm text-[#A1A1A1]">
                    {plan.period}
                  </span>
                </div>

                <p className="mt-2 text-xs text-[#A1A1A1]">
                  Example price · USD
                </p>
              </div>

              <div className="my-8 border-t border-white/10" />

              <ul className="flex-1 space-y-5">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-sm text-[#A1A1A1]"
                  >
                    <Check
                      size={17}
                      color="#C6FF4D"
                      className="mt-0.5 shrink-0"
                    />
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`mt-10 flex items-center justify-between px-6 py-4 text-sm font-bold transition ${
                  plan.featured
                    ? "bg-[#C6FF4D] !text-[#101010] hover:bg-white"
                    : "border border-white/20 text-[#F5F5F0] hover:border-[#C6FF4D] hover:text-[#C6FF4D]"
                }`}
              >
                <span
                  style={{
                    color: plan.featured ? "#101010" : "#F5F5F0",
                  }}
                >
                  GET STARTED
                </span>

                <ArrowUpRight
                  size={18}
                  color={plan.featured ? "#101010" : "currentColor"}
                />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Pricing;
