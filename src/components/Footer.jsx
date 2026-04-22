import {
  createFooterColumnModal,
  createSocialModal,
  legalModalMessages,
} from "../config/modalContent";
import { FOOTER_COLUMNS } from "../config/siteContent";
import { arrowIconUrl, footerLogoUrl } from "../config/siteAssets";
const socialLinks = [
  {
    label: "Instagram",
    href: "#",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4 opacity-80"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <path d="M17.5 6.5h.01" />
      </svg>
    ),
  },
  {
    label: "Twitter",
    href: "#",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4 opacity-80"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M18.9 7.15c.01.17.01.35.01.52 0 5.28-4.02 11.36-11.37 11.36-2.26 0-4.36-.66-6.13-1.8a8.1 8.1 0 0 0 5.96-1.67 4.01 4.01 0 0 1-3.75-2.78c.25.04.5.06.77.06.37 0 .73-.05 1.07-.14A4.01 4.01 0 0 1 2.3 8.77v-.05c.54.3 1.16.49 1.82.51A4.01 4.01 0 0 1 2.88 3.9a11.38 11.38 0 0 0 8.26 4.19 4.52 4.52 0 0 1-.1-.92 4.01 4.01 0 0 1 6.94-2.74 7.88 7.88 0 0 0 2.54-.97 4.02 4.02 0 0 1-1.76 2.21A8 8 0 0 0 21 5.04a8.62 8.62 0 0 1-2.1 2.11Z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "#",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4 opacity-80"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M6.94 8.5A1.56 1.56 0 1 1 6.94 5.4a1.56 1.56 0 0 1 0 3.1ZM5.56 10h2.77v8.92H5.56V10Zm4.51 0h2.65v1.22h.04c.37-.7 1.28-1.45 2.64-1.45 2.82 0 3.34 1.86 3.34 4.28v4.87h-2.76v-4.32c0-1.03-.02-2.36-1.44-2.36-1.45 0-1.67 1.13-1.67 2.29v4.39h-2.8V10Z" />
      </svg>
    ),
  },
];

function Footer({ onOpenModal }) {
  return (
    <footer
      id="contact"
      className="overflow-hidden bg-[#232326] px-6 pb-8 pt-10 md:px-20 md:pb-10 md:pt-12"
    >
      <div className="mx-auto max-w-[1240px]">
        <div className="flex w-full flex-col gap-10 text-white md:flex-row md:items-start md:justify-between md:gap-12">
          <div className="flex max-w-[300px] flex-col items-start gap-5">
            <div className="flex flex-col items-start gap-1">
              <a href="/#top" aria-label="Cogniq AI homepage">
                <img
                  src={footerLogoUrl}
                  alt="Cogniq AI"
                  className="mb-1 h-[32px] w-auto cursor-pointer"
                  referrerPolicy="no-referrer"
                />
              </a>
              <p className="text-[12px] italic tracking-wide text-white/50">
                A Cogniq Labs Division
              </p>
            </div>

            <p className="text-[15px] leading-relaxed text-white/75">
              Building intelligent AI apps that transform how you interact with
              technology.
            </p>

            <div className="mt-1 flex gap-3">
              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(event) => {
                    event.preventDefault();
                    onOpenModal?.({
                      ...createSocialModal(item.label),
                    });
                  }}
                  aria-label={item.label}
                  className="flex h-[36px] w-[36px] cursor-pointer items-center justify-center rounded-lg border border-white/50 transition-colors hover:border-white hover:bg-white/10"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="grid w-full grid-cols-2 gap-x-8 gap-y-10 md:max-w-[760px] md:grid-cols-4 md:gap-x-12 md:gap-y-0">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title} className="flex flex-col">
                <h3 className="mb-4 text-[16px] font-semibold">{column.title}</h3>

                <ul className="space-y-3 text-[14px] text-white/60">
                  {column.links.map((link) => (
                    <li
                      key={link}
                      onClick={() =>
                        onOpenModal?.({
                          ...createFooterColumnModal(column.title),
                        })
                      }
                      className="cursor-pointer transition-colors hover:text-white"
                    >
                      {link === "All Services ->" ? (
                        <span className="group inline-flex items-center gap-2 align-middle text-white/60 transition-colors hover:text-white">
                          <span>All Services</span>
                          <img
                            src={arrowIconUrl}
                            alt="Arrow"
                            className="relative top-[1px] h-auto w-[16px] self-center opacity-60 brightness-0 invert transition duration-200 group-hover:translate-x-1 group-hover:opacity-100"
                            referrerPolicy="no-referrer"
                          />
                        </span>
                      ) : (
                        link
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6">
          <div className="flex flex-col items-center justify-between gap-3 text-[13px] text-white/40 md:flex-row">
            <p>&copy; 2026 Cogniq AI. All Rights Reserved.</p>

            <div className="flex items-center gap-2 md:gap-4">
              <a
                href="#"
                onClick={(event) => {
                  event.preventDefault();
                  onOpenModal?.(legalModalMessages.terms);
                }}
                className="cursor-pointer transition-colors hover:text-white/70"
              >
                Terms of service
              </a>
              <span className="hidden text-white/20 md:inline">|</span>
              <a
                href="#"
                onClick={(event) => {
                  event.preventDefault();
                  onOpenModal?.(legalModalMessages.privacy);
                }}
                className="cursor-pointer transition-colors hover:text-white/70"
              >
                Privacy Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
