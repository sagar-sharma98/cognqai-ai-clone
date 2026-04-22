import { modalMessages } from "../config/modalContent";
import { SERVICE_CARDS } from "../config/siteContent";
import { arrowIconUrl } from "../config/siteAssets";
import FeatureIconBadge from "./ui/FeatureIconBadge";

function ServicesSection({ onOpenModal }) {
  return (
    <section
      id="services"
      className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-12 lg:py-24"
    >
      <div className="max-w-3xl">
        <h2 className="font-poppins text-[22px] font-bold uppercase leading-tight tracking-tight text-[#1C2482] md:text-[26px]">
          Our Services
        </h2>

        <div className="mt-2 h-1 w-10 rounded-full bg-gradient-to-r from-[#1C2482] to-[#794CFA]" />

        <p className="mt-4 max-w-[500px] font-inter text-[15px] font-medium leading-relaxed text-[#646464] md:text-[17px]">
          Solve your biggest challenges with end-to-end AI solutions.
        </p>
      </div>

      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        {SERVICE_CARDS.map((service) => (
          <article
            key={service.title}
            style={{
              transitionDuration: "600ms",
              transitionDelay: "0ms",
              transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
              willChange: "auto",
            }}
          >
            <div className="flex h-full flex-col items-start gap-3 rounded-[14px] border border-[#EAEBFF] bg-[#F5F6FF] p-6 transition-shadow hover:shadow-md">
              <FeatureIconBadge
                iconUrl={service.iconUrl}
                iconClassName="h-auto w-[20px]"
              />

              <h3 className="font-inter text-[16px] font-bold text-[#4636B9]">
                {service.title}
              </h3>

              <p className="font-inter text-[14px] font-medium leading-relaxed text-[#3D3D3D]">
                {service.description}
              </p>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-8 flex justify-center">
        <div
          style={{
            transitionDuration: "600ms",
            transitionDelay: "400ms",
            transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
            willChange: "auto",
          }}
        >
          <a
            href="#"
            onClick={(event) => {
              event.preventDefault();
              onOpenModal?.(modalMessages.servicesOverview);
            }}
            className="group flex items-center gap-2 font-inter text-[14px] font-semibold text-[#4636B9]"
          >
            <span>View all Services</span>
            <img
              src={arrowIconUrl}
              alt="Arrow"
              className="h-auto w-[22px] transition-transform group-hover:translate-x-2"
              referrerPolicy="no-referrer"
            />
          </a>
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;
