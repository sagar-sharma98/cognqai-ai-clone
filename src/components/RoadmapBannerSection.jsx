import { modalMessages } from "../config/modalContent";
import { arrowIconUrl, roadmapBannerImageUrl } from "../config/siteAssets";

function RoadmapBannerSection({ onOpenModal }) {
  return (
    <section className="mx-auto max-w-[1240px] px-6 py-14 md:px-10">
      <div
        style={{
          transitionDuration: "600ms",
          transitionDelay: "0ms",
          transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
          willChange: "auto",
        }}
      >
        <div className="relative flex min-h-[260px] w-full items-center justify-center overflow-hidden rounded-2xl p-8 text-center md:min-h-[320px] md:p-10">
          <img
            src={roadmapBannerImageUrl}
            alt="Ready to transform"
            className="absolute inset-0 h-full w-full object-cover"
            referrerPolicy="no-referrer"
          />

          <div className="absolute inset-0 bg-black/70" />

          <div className="relative z-10 flex max-w-3xl flex-col items-center gap-4">
            <h2 className="font-poppins text-[24px] font-bold leading-tight text-white md:text-[30px]">
              Ready to transform Your Workflow?
            </h2>

            <p className="max-w-xl font-inter text-sm font-medium leading-relaxed text-white/80 md:text-base">
              Let&apos;s build a clear, actionable roadmap to solve your biggest
              operational challenges with AI
            </p>

            <a
              href="/#contact"
              onClick={(event) => {
                event.preventDefault();
                onOpenModal?.(modalMessages.roadmapStrategyCall);
              }}
              className="group mt-3 flex items-center justify-center gap-2 whitespace-nowrap rounded-md bg-gradient-to-r from-[#1C2482] to-[#794CFA] px-7 py-3.5 font-inter text-sm font-semibold text-white shadow-lg transition-opacity hover:opacity-90"
              style={{ color: "#ffffff" }}
            >
              Book a Strategy Call
              <img
                src={arrowIconUrl}
                alt="Arrow"
                className="w-4 brightness-0 invert transition-transform group-hover:translate-x-1"
                referrerPolicy="no-referrer"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default RoadmapBannerSection;
