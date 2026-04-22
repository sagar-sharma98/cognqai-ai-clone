import { useEffect, useState } from "react";
import { modalMessages, createPageModal } from "../config/modalContent";
import { NAV_ITEMS } from "../config/siteContent";
import { companyLogoUrl } from "../config/siteAssets";
const activeTabColor = "#794cfa";
const inactiveTabColor = "#4e4e4e";
const tabFontSize = "15px";

function BrandMark() {
  return (
    <img
      src={companyLogoUrl}
      alt="Cogniq AI"
      className="h-[28px] w-auto"
      referrerPolicy="no-referrer"
    />
  );
}

function MenuToggle({ open, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--border-soft)] bg-white text-slate-700 shadow-[0_10px_30px_rgba(15,23,42,0.06)] transition hover:border-[var(--brand)]/30 hover:text-[var(--brand)] lg:hidden"
      aria-label={open ? "Close navigation menu" : "Open navigation menu"}
      aria-expanded={open}
    >
      <span className="relative h-4 w-5">
        <span
          className={`absolute left-0 top-0 h-0.5 w-5 rounded-full bg-current transition ${
            open ? "translate-y-[7px] rotate-45" : ""
          }`}
        />
        <span
          className={`absolute left-0 top-[7px] h-0.5 w-5 rounded-full bg-current transition ${
            open ? "opacity-0" : "opacity-100"
          }`}
        />
        <span
          className={`absolute left-0 top-[14px] h-0.5 w-5 rounded-full bg-current transition ${
            open ? "-translate-y-[7px] -rotate-45" : ""
          }`}
        />
      </span>
    </button>
  );
}

function NavLinks({ currentPath, mobile = false, onNavigate, onOpenModal }) {
  return (
    <ul
      className={
        mobile
          ? "flex flex-col gap-2"
          : "hidden items-center gap-4 lg:flex xl:gap-5"
      }
    >
      {NAV_ITEMS.map((item) => {
        const isActive = currentPath === item.path;

        return (
          <li key={item.label}>
            <a
              href={item.href}
              onClick={(event) => {
                onNavigate?.();
                if (item.path !== "/") {
                  event.preventDefault();
                  onOpenModal?.(createPageModal(item.label));
                }
              }}
              className="inline-flex rounded-full px-2 py-1.5 font-medium transition"
              style={{
                color: isActive ? activeTabColor : inactiveTabColor,
                fontSize: tabFontSize,
              }}
            >
              {item.label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

function Navbar({ currentPath = "/", onOpenModal }) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border-soft)] bg-white/92 backdrop-blur-xl">
      <div className="grid grid-cols-[auto_1fr_auto] items-center gap-6 py-4 pl-14 pr-10 sm:pl-16 sm:pr-12 lg:pl-20 lg:pr-16">
        <a href="/#top" className="shrink-0" aria-label="Cogniq AI homepage">
          <BrandMark />
        </a>

        <nav
          aria-label="Primary navigation"
          className="flex items-center justify-center"
        >
          <NavLinks currentPath={currentPath} onOpenModal={onOpenModal} />
        </nav>

        <div className="flex items-center justify-end gap-3">
          <a
            href="/#contact"
            onClick={(event) => {
              event.preventDefault();
              onOpenModal?.(modalMessages.contact);
            }}
            className="hidden cursor-pointer items-center justify-center gap-2 rounded-md bg-gradient-to-r from-[#1C2482] to-[#794CFA] px-5 py-2.5 text-nowrap text-[14px] font-semibold text-white transition-all hover:opacity-90 hover:shadow-lg md:flex md:mr-4 lg:mr-6"
            style={{ color: "#ffffff" }}
          >
            Contact Us
          </a>

          <MenuToggle open={isOpen} onClick={() => setIsOpen((value) => !value)} />
        </div>
      </div>

      <div
        className={`overflow-hidden border-t border-[var(--border-soft)] bg-white transition-[max-height,opacity] duration-300 lg:hidden ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-6 sm:px-8">
          <NavLinks
            currentPath={currentPath}
            mobile
            onNavigate={() => setIsOpen(false)}
            onOpenModal={onOpenModal}
          />

          <a
            href="/#contact"
            onClick={(event) => {
              event.preventDefault();
              setIsOpen(false);
              onOpenModal?.(modalMessages.contact);
            }}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-gradient-to-r from-[#1C2482] to-[#794CFA] px-5 py-2.5 text-nowrap text-[14px] font-semibold text-white transition-all hover:opacity-90 hover:shadow-lg"
            style={{ color: "#ffffff" }}
          >
            Contact Us
          </a>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
