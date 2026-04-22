import { modalMessages } from "../config/modalContent";
import { aboutImageUrl } from "../config/siteAssets";
import SectionPill from "./ui/SectionPill";

function TechImagePlaceholder() {
  return (
    <img
      src={aboutImageUrl}
      alt="Robot hand"
      className="h-auto w-full max-w-[420px] rounded-[14px] object-cover shadow-sm"
      referrerPolicy="no-referrer"
    />
  );
}

function AboutSection({ onOpenModal }) {
  return (
    <section
      id="about"
      className="flex w-full scroll-mt-24 justify-center overflow-hidden bg-[#F5F6FF] py-14"
    >
      <div className="w-full max-w-[1240px] px-6 md:px-10">
        <div className="flex w-full flex-col items-center gap-8 md:flex-row lg:gap-12">
         <div className="flex w-full items-center justify-center gap-8 md:w-1/2 lg:w-auto lg:justify-start">
            <div className="hidden lg:block shrink-0">
              <div
                className="animate-fade-in-visible"
                style={{
                  transitionDuration: "600ms",
                  transitionDelay: "200ms",
                  transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                  willChange: "auto",
                }}
              >
                <svg
                  width="72"
                  height="440"
                  viewBox="0 0 84 522"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-auto w-14 max-h-[400px]"
                >
                  <rect width="84" height="522" fill="url(#aboutLeftBarGradient)" />
                  <defs>
                    <linearGradient
                      id="aboutLeftBarGradient"
                      x1="0"
                      y1="0"
                      x2="84"
                      y2="522"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#794CFA" />
                      <stop offset="1" stopColor="#1C2482" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>

            <div className="animate-fade-right-visible flex w-full shrink-0 justify-center lg:w-auto">
              <TechImagePlaceholder />
            </div>
          </div>

          <div className="animate-fade-left-visible flex w-full flex-col items-start gap-5 md:w-1/2 lg:max-w-[540px]">
            <SectionPill>About Us</SectionPill>

            <p className="flex flex-wrap items-center gap-2 text-[#1C2482] font-poppins text-[15px] font-bold leading-tight md:text-[17px]">
              <span>Engineering Trust.</span>
              <span className="text-[#794CFA]">Delivering Intelligence.</span>
            </p>

            <h2 className="text-[#000] font-poppins text-[22px] font-semibold leading-tight md:text-[26px]">
              At Cogniq AI
            </h2>

            <p className="text-[#4E4E4E] font-inter text-[15px] font-medium leading-relaxed md:text-[17px]">
              we don&apos;t just develop features, we build full-scale AI
              systems designed for clarity, transparency, and long-term
              growth. From startups to enterprises, we partner with teams
              that want to innovate without compromising on{" "}
              <span className="font-bold text-[#1C2482]">quality.</span>
            </p>

            <a
              href="#"
              onClick={(event) => {
                event.preventDefault();
                onOpenModal?.(modalMessages.aboutExpansion);
              }}
              className="mt-2 flex cursor-pointer items-center justify-center gap-2.5 text-nowrap rounded-md bg-gradient-to-r from-[#1C2482] to-[#794CFA] px-5 py-2.5 shadow-md transition-opacity hover:opacity-90"
            >
              <span className="font-inter text-[14px] font-semibold text-white md:text-[15px]">
                Know more about Us
              </span>
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 text-white"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7 17 17 7" />
                <path d="M9 7h8v8" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
