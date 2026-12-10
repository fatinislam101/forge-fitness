
import { ArrowUpRight, Mail, AtSign } from "lucide-react";

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#101010]">
      <div className="container py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <a
              href="#home"
              className="font-heading text-3xl font-bold tracking-tight text-[#F5F5F0]"
            >
              FORGE<span className="text-[#C6FF4D]">.</span>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-7 text-[#A1A1A1]">
              BUILT BY DISCIPLINE. DEFINED BY RESULTS.
              <br />
              A sample fitness website concept for gyms and personal trainers.
            </p>

            <a
              href="#contact"
              className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#C6FF4D] transition hover:gap-4"
            >
              EXPLORE THIS DEMO
              <ArrowUpRight size={17} />
            </a>
          </div>

          <div>
            <h4 className="mb-5 text-xs font-bold tracking-[0.2em] text-[#F5F5F0]">
              EXPLORE
            </h4>

            <ul className="space-y-4 text-sm text-[#A1A1A1]">
              <li><a href="#home" className="transition hover:text-[#C6FF4D]">Home</a></li>
              <li><a href="#about" className="transition hover:text-[#C6FF4D]">About</a></li>
              <li><a href="#programs" className="transition hover:text-[#C6FF4D]">Programs</a></li>
              <li><a href="#transformations" className="transition hover:text-[#C6FF4D]">Programs Showcase</a></li>
              <li><a href="#pricing" className="transition hover:text-[#C6FF4D]">Pricing</a></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-5 text-xs font-bold tracking-[0.2em] text-[#F5F5F0]">
              CONTACT
            </h4>

            <ul className="space-y-4 text-sm text-[#A1A1A1]">
              <li>
                <a
                  href="#contact"
                  className="transition hover:text-[#C6FF4D]"
                >
                  Contact Form Demo
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={15} />
                Client email goes here
              </li>
              <li className="flex items-center gap-2">
                <AtSign size={15} />
                Client Instagram goes here
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-white/10 pt-7 text-xs text-[#777777] md:flex-row">
          <p>© {new Date().getFullYear()} FORGE FITNESS. ALL RIGHTS RESERVED.</p>
          <p>DEMO WEBSITE · CUSTOMIZABLE FOR CLIENTS</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
