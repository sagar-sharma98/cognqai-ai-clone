const processSteps = [
  {
    number: "01",
    title: "Discovery & Strategy",
    description: "Understand challenges and design a strategic AI roadmap.",
    image: "https://cogniqai.ai//HomePage/ProcessDiscovery.png",
  },
  {
    number: "02",
    title: "Design & Prototype",
    description: "Detailed wireframes and interactive prototypes.",
    image: "https://cogniqai.ai///HomePage/ProcessDesign.png",
  },
  {
    number: "03",
    title: "Development & Testing",
    description: "Rigorous testing and continuous collaboration.",
    image: "https://cogniqai.ai//HomePage/ProcessDevelopment.png",
  },
  {
    number: "04",
    title: "Launch & Growth",
    description: "Deploy and optimize for continued success.",
    image: "https://cogniqai.ai/HomePage/ProcessLaunch.png",
  },
];

function ProcessCard({ step }) {
  return (
    <article
      className="h-full"
      style={{
        transitionDuration: "600ms",
        transitionDelay: "0ms",
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
        willChange: "auto",
      }}
    >
      <div className="group relative h-[240px] w-full overflow-hidden rounded-[16px] shadow-md md:h-[280px]">
        <img
          src={step.image}
          alt={step.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

        <div className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 font-inter text-[14px] font-bold text-[#1C2482] shadow-sm">
          {step.number}
        </div>

        <div className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-1 p-5">
          <h3 className="font-poppins text-[17px] font-bold text-white md:text-[20px]">
            {step.title}
          </h3>

          <p className="font-inter text-[12px] leading-relaxed text-white/85">
            {step.description}
          </p>
        </div>
      </div>
    </article>
  );
}

function ProcessSection() {
  return (
    <section
      id="process"
      className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-12 lg:py-24"
    >
      <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-lg">
          <div className="inline-flex flex-col items-start">
            <h2 className="font-poppins text-[22px] font-bold uppercase leading-tight tracking-tight text-[#1C2482] md:text-[26px]">
              Our Process
            </h2>
            <div className="mt-2 h-1 w-10 rounded-full bg-gradient-to-r from-[#1C2482] to-[#794CFA]" />
          </div>
        </div>

        <p className="max-w-xl font-inter text-[15px] font-medium leading-relaxed text-[#646464] md:text-[17px] lg:pt-1">
          From concept to creation, seamlessly.
        </p>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {processSteps.map((step) => (
          <ProcessCard key={step.number} step={step} />
        ))}
      </div>
    </section>
  );
}

export default ProcessSection;