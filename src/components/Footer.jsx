import { useNavigate } from "react-router-dom";
import { Instagram, Linkedin, MapPin } from "lucide-react";
import { Crisp } from "crisp-sdk-web";
import { goToApp } from "../utils/deviceRedirect";
import { LEGAL_ENTITY_NAME } from "../constants/legal";
import BlurText from "./ui/BlurText";
import { LandingCta } from "./ui/LandingCta";

const GLASS_MARK_URL =
  "https://res.cloudinary.com/ece5jmhy/image/upload/v1797847617/glass-mark.png";

// Help Centre opens the support chat when Crisp is configured; the mailto
// href stays as the no-JS / chat-disabled fallback.
const openChat = (e) => {
  if (!import.meta.env.VITE_CRISP_WEBSITE_ID) return;
  e.preventDefault();
  Crisp.chat.open();
};

const links = {
  Product: [
    { label: "Features", href: "/#solution" },
    { label: "How It Works", href: "/#how-it-works" },
    { label: "Integrations", href: null },
  ],
  "Use Cases": [
    { label: "Schools", href: null },
    { label: "Religious Organizations", href: null },
    { label: "Clubs", href: null },
    { label: "Professional Bodies", href: null },
  ],
  Resources: [{ label: "Help Centre", href: "mailto:glasspayhq@gmail.com", chat: true }],
  Company: [
    { label: "About", href: null },
    { label: "Team", href: null },
    { label: "Careers", href: null },
    { label: "Contact", href: "mailto:glasspayhq@gmail.com" },
  ],
  Legal: [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
    { label: "Cookie Policy", href: "/cookies" },
    { label: "Acceptable Use", href: "/acceptable-use" },
    { label: "Refund Policy", href: "/refund-policy" },
  ],
};

// Official white X artwork from https://about.x.com/en/who-we-are/brand-toolkit
function XLogo({ className, ...props }) {
  return (
    <svg viewBox="0 0 1200 1227" className={`${className} scale-[0.85]`} {...props}>
      <path
        fill="white"
        d="M714.163 519.284L1160.89 0H1055.03L667.137 450.887L357.328 0H0L468.492 681.821L0 1226.37H105.866L515.491 750.218L842.672 1226.37H1200L714.137 519.284H714.163ZM569.165 687.828L521.697 619.934L144.011 79.6944H306.615L611.412 515.685L658.88 583.579L1055.08 1150.3H892.476L569.165 687.854V687.828Z"
      />
    </svg>
  );
}

const socials = [
  { label: "X", href: "https://x.com/glasspayhq", Icon: XLogo, ariaLabel: "X (Twitter)" },
  {
    label: "Instagram",
    href: "https://www.instagram.com/glasspayhq",
    Icon: Instagram,
    ariaLabel: "Instagram",
  },
  {
    label: "LinkedIn",
    href: "https://ng.linkedin.com/company/glass-finance",
    Icon: Linkedin,
    ariaLabel: "LinkedIn",
  },
];

export default function Footer() {
  const navigate = useNavigate();

  return (
    <footer className="relative isolate overflow-hidden bg-brand-ink text-white">
      <div className="mx-auto max-w-[1140px] px-6 pt-20 md:pt-28">
        <div className="mx-auto max-w-[860px] pb-12 text-center md:pb-14">
          <h2 className="mb-2 grid text-[clamp(30px,5vw,54px)] leading-tight font-bold tracking-tight text-white">
            <BlurText
              text="Stop chasing payments."
              delay={80}
              animateBy="words"
              direction="top"
              stepDuration={0.35}
              centered
            />
            <BlurText
              text="Start building your Organization."
              delay={120}
              animateBy="words"
              direction="top"
              stepDuration={0.35}
              centered
            />
          </h2>
          <p className="mx-auto mb-10 max-w-[720px] text-[16px] leading-relaxed text-white/60">
            Join other forward-thinking communities today.
          </p>
          <LandingCta
            onClick={() => goToApp("/sign-up", navigate)}
            radius="sm"
            className="shadow-lg shadow-white/20"
          >
            Get Started
          </LandingCta>
        </div>

        <div className="mb-9 flex flex-col gap-3 sm:flex-row sm:justify-between sm:gap-6 md:mb-11">
          <div>
            <a href="/" className="mb-3 inline-flex items-center gap-2 no-underline">
              {/* Contrast and screen blending remove the glass mark's dark export matte. */}
              <img
                src={GLASS_MARK_URL}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-7 w-7 object-contain mix-blend-screen contrast-[1.35]"
              />
              <span className="text-[20px] font-bold text-white">Glass</span>
            </a>
            <a
              href="https://www.google.com/maps/search/?api=1&query=1%2C+Onyemargwu+Street%2C+Abule+Egba%2C+Lagos"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[13px] text-white/50 no-underline transition-colors hover:text-white"
            >
              <MapPin size={14} className="shrink-0 text-white/40" aria-hidden="true" />
              1, Onyemargwu Street, Abule Egba, Lagos
            </a>
          </div>
          <p className="text-[13px] text-white/50 sm:pt-1.5 sm:text-right">
            Copyright © {new Date().getFullYear()} {LEGAL_ENTITY_NAME} | Made for Nigerian
            communities
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:flex lg:justify-between">
          {Object.entries(links).map(([section, items]) => (
            <div key={section}>
              <p className="text-[13px] font-bold text-white mb-4">{section}</p>
              <ul className="space-y-2.5 list-none p-0 m-0">
                {items.map(({ label, href, target, rel, Icon, ariaLabel, chat }) => (
                  <li key={label}>
                    {href ? (
                      <a
                        href={href}
                        target={target}
                        rel={rel}
                        onClick={chat ? openChat : undefined}
                        className="text-[13px] text-white/60 hover:text-white no-underline transition-colors"
                        aria-label={ariaLabel}
                      >
                        {Icon ? (
                          <span className="flex items-center gap-2">
                            <Icon className="h-5 w-5 text-white" />
                            <span>{label}</span>
                          </span>
                        ) : (
                          <span>{label}</span>
                        )}
                      </a>
                    ) : (
                      <span className="text-[13px] text-white/35 cursor-default select-none">
                        {label}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Socials sit in the nav grid so the heading lines up with the
              other columns; the icons stay in a single horizontal row. */}
          <div>
            <p className="text-[13px] font-bold text-white mb-4">Social</p>
            <div className="-ml-2 flex items-center gap-1">
              {socials.map(({ label, href, Icon, ariaLabel }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={ariaLabel}
                  className="flex shrink-0 items-center justify-center rounded-g-1 p-2 transition-colors hover:bg-white/10"
                >
                  <Icon className="h-5 w-5 text-white" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none mt-12 text-center text-[19vw] leading-[0.85] font-medium whitespace-nowrap text-white/[0.025] select-none md:mt-16"
      >
        GLASSPAY
      </div>
    </footer>
  );
}
