import { modalMessages } from "../config/modalContent";
import { arrowIconUrl } from "../config/siteAssets";

function CTASection({ onOpenModal }) {
  return (
    <section className="bg-gradient-to-r from-[#F0F2FF] via-[#E8ECFF] to-[#F5F6FF] py-6">
      <div className="mx-auto max-w-[1240px] px-6 md:px-10">
        <div
          style={{
            transitionDuration: "600ms",
            transitionDelay: "0ms",
            transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
            willChange: "auto",
          }}
        >
          <div className="flex flex-col items-center justify-between gap-5 md:flex-row">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#1C2482] to-[#794CFA] text-white">
                <svg
                  viewBox="0 0 24 24"
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M13 2 6 13h5l-1 9 8-12h-5l0-8Z" />
                </svg>
              </div>

              <div>
                <h2 className="font-poppins text-[17px] font-bold text-[#1C2482] md:text-[19px]">
                  Unlock AI Potential
                </h2>
                <p className="font-inter text-[13px] font-medium text-[#666]">
                  Discover how we can transform your operations
                </p>
              </div>
            </div>

            <a
              href="/#services"
              onClick={(event) => {
                event.preventDefault();
                onOpenModal?.(modalMessages.exploreSolutions);
              }}
              className="group flex cursor-pointer items-center justify-center whitespace-nowrap rounded-md border-2 border-[#1C2482] px-6 py-3 font-inter text-[14px] font-semibold text-[#1C2482] transition-all hover:bg-[#1C2482] hover:text-white"
            >
              <span className="transition-colors group-hover:text-white">
                Explore Solutions
              </span>
              <img
                src={arrowIconUrl}
                alt="Arrow"
                className="ml-2 inline-block h-auto w-[18px] transition duration-200 group-hover:brightness-0 group-hover:invert"
                referrerPolicy="no-referrer"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CTASection;
