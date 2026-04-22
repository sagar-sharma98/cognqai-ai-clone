import { modalMessages } from "../config/modalContent";
import {
  heroBackgroundUrl,
  ideaIconUrl,
  bullsEyeIconUrl,
  magicSparklesIconUrl,
} from "../config/siteAssets";

const floatingIcons = [
  {
    label: "Idea",
    className:
      "left-[7%] top-[19%] hidden h-12 w-12 lg:block xl:left-[8%] xl:top-[18%]",
    iconUrl: ideaIconUrl,
  },
  {
    label: "Goal",
    className:
      "right-[8%] top-[21%] hidden h-12 w-12 lg:block xl:right-[9%] xl:top-[20%]",
    iconUrl: bullsEyeIconUrl,
  },
  {
    label: "Spark",
    className:
      "bottom-[18%] right-[15%] hidden h-12 w-12 md:block lg:right-[16%] xl:bottom-[20%]",
    iconUrl: magicSparklesIconUrl,
  },
];

function HeroSection({ onOpenModal }) {
  return (
    <section
      id="hero"
      className="relative flex min-h-[calc(100vh-72px)] items-center overflow-hidden bg-center bg-cover bg-no-repeat px-6 pb-16 pt-16 sm:px-8 lg:px-12 lg:min-h-[calc(100vh-68px)] lg:pb-20 lg:pt-20"
      style={{
        backgroundImage: `url("${heroBackgroundUrl}")`,
      }}
    >
      {floatingIcons.map((item) => (
        <img
          key={item.label}
          src={item.iconUrl}
          alt=""
          aria-hidden="true"
          className={`pointer-events-none absolute ${item.className}`}
          referrerPolicy="no-referrer"
        />
      ))}

      <div className="mx-auto max-w-6xl text-center">
        <h1 className="mx-auto max-w-5xl px-4 font-poppins text-[30px] font-bold leading-[1.2em] tracking-[0.02em] text-[#444343] sm:text-[36px] md:px-0 md:text-[52px]">
          <span className="block">
            Building <span className="text-[#794CFA]">Intelligent</span>,
            scalable AI
          </span>
          <span className="block">
            solutions for the <span className="text-[#794CFA]">Next</span>
          </span>
          <span className="block">Generation</span>
        </h1>

        <p className="mx-auto mt-6 max-w-[680px] px-4 text-center font-inter text-base font-medium leading-[1.7em] text-[#666] md:px-0 md:text-[19px]">
          Your premier AI &amp; Software engineering partner - transforming
          ideas into reliable, high-performance products.
        </p>

        <div className="mt-10 flex w-full flex-col items-center justify-center gap-5 md:flex-row md:px-0">
          <a
            href="/#services"
            onClick={(event) => {
              event.preventDefault();
                onOpenModal?.(modalMessages.exploreSolutions);
              }}
            className="flex w-full items-center justify-center rounded-md border border-[#1C2482] px-12 py-4 text-center font-inter text-[15px] font-medium text-[#4636B9] transition-colors hover:bg-gray-50 md:w-auto"
          >
            Explore our services
          </a>

          <a
            href="/#contact"
            onClick={(event) => {
              event.preventDefault();
                onOpenModal?.(modalMessages.strategyCall);
              }}
            className="flex w-full items-center justify-center rounded-md bg-gradient-to-r from-[#1C2482] to-[#794CFA] px-12 py-4 text-center font-inter text-[15px] font-medium text-white shadow-md transition-opacity hover:opacity-90 md:w-auto"
            style={{ color: "#ffffff" }}
          >
            Book a Strategy Call
          </a>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
