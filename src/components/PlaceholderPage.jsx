import { modalMessages } from "../config/modalContent";
import SectionPill from "./ui/SectionPill";

function PlaceholderPage({ title, description, onOpenModal }) {
  return (
    <main className="mx-auto flex min-h-[calc(100vh-88px)] max-w-7xl items-center px-6 py-16 sm:px-8 lg:px-12 lg:py-24">
      <section className="w-full rounded-[2rem] border border-[rgba(123,92,255,0.1)] bg-white/92 p-10 shadow-[0_20px_48px_rgba(123,92,255,0.08)] backdrop-blur-sm sm:p-14">
        <div className="max-w-3xl">
          <SectionPill className="bg-[rgba(123,92,255,0.1)] text-[var(--brand-dark)] shadow-none">
            Dummy Page
          </SectionPill>

          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            {title}
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-9 text-slate-600 sm:text-xl">
            {description}
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="/#top"
              className="inline-flex items-center justify-center rounded-2xl bg-[linear-gradient(135deg,var(--brand-dark),var(--brand))] px-8 py-4 text-lg font-semibold text-white shadow-[0_18px_36px_rgba(93,53,255,0.24)] transition hover:-translate-y-0.5 hover:shadow-[0_22px_42px_rgba(93,53,255,0.32)]"
            >
              Back to Home
            </a>

            <a
              href="/#contact"
              onClick={(event) => {
                event.preventDefault();
                onOpenModal?.(modalMessages.placeholderContact);
              }}
              className="inline-flex items-center justify-center rounded-2xl border border-[var(--brand-dark)] px-8 py-4 text-lg font-semibold text-[var(--brand-dark)] transition hover:bg-[var(--brand-dark)] hover:text-white"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

export default PlaceholderPage;
