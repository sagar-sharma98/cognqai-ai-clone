import { WHY_CHOOSE_REASONS } from "../config/siteContent";
import FeatureIconBadge from "./ui/FeatureIconBadge";

function WhyChooseSection() {
  return (
    <section
      id="why-choose-us"
      className="scroll-mt-24 bg-gradient-to-br from-[#F8F9FF] to-[#F0F2FF] py-20"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-14">
          <div className="max-w-md">
            <h2 className="font-poppins text-[22px] font-bold uppercase leading-tight tracking-tight text-[#1C2482] md:text-[26px]">
              Why Choose Us
            </h2>
            <div className="w-10 h-1 bg-gradient-to-r from-[#1C2482] to-[#794CFA] rounded-full mt-2" />

            <p className="mt-4 font-inter text-[15px] font-medium leading-relaxed text-[#646464] md:text-[17px]">
              Passion for precision, commitment to quality.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {WHY_CHOOSE_REASONS.map((reason) => (
              <article
                key={reason.title}
                className="h-full"
                style={{
                  transitionDuration: "600ms",
                  transitionDelay: "0ms",
                  transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                  willChange: "auto",
                }}
              >
                <div className="flex h-full items-start gap-4 rounded-[12px] border border-[#E8EAFF] bg-white p-5 transition-shadow hover:shadow-sm">
                  <FeatureIconBadge
                    iconUrl={reason.iconUrl}
                    sizeClassName="h-[38px] w-[38px]"
                    shapeClassName="rounded-lg"
                    iconClassName="h-auto w-[18px]"
                  />

                  <div>
                    <h3 className="font-inter text-[15px] font-bold leading-tight text-[#1C2482]">
                      {reason.title}
                    </h3>

                    <p className="mt-1 font-inter text-[13px] font-medium leading-relaxed text-[#666]">
                      {reason.description}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseSection;
