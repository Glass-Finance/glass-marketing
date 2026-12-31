import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { goToApp } from "../../utils/deviceRedirect";
import useScrollSteps from "../../hooks/useScrollSteps";
import { cldUrl } from "../../lib/cloudinary";

// ── How it works (members) ─────────────────────────────────────────────────
// ONE purple card that walks through the steps. Each step is a "scene"
// (circled icon + title + framed screenshot); all scenes are stacked in the
// same card and only the active one is visible, so switching steps swaps the
// content, not the card. Styling is the shared .hiw-* block in index.css.
//
// SCROLL-DRIVEN, not timed: the card is pinned in the viewport (sticky) and
// the step follows how far you have scrolled through the tall .hiw-track
// wrapper — one scroll zone per step. After the last step the card unpins and
// the page carries on to the next section. See useScrollSteps and the
// .hiw-track / .hiw-pin rules in index.css. There is no autoplay, hover-pause
// or swipe any more.
//
// Geometry is in the card's own coordinate space (1216x587):
//   ix        – left offset of the info block (icon + title), % of card width
//   ar        – aspect ratio of the screenshot box, used once on mobile
//   dir       – which way the screenshot slides in (+1 right, -1 left)
//   radius    – corner radius of the screenshot (--hiw-r). Steps 1 and 2 are
//               mobile screens that run off the bottom of the card, so their
//               bottom corners are square, as in the design.
//   framePos  – the bordered frame, % of the card. On steps 1 and 2 the frame
//               is taller than the card on purpose: the card clips it, which
//               is what makes the screen look like it continues below.
//   screenPos – the screenshot inside its frame, % of the frame
const STEPS = [
  {
    ix: "1.974%",
    ar: "500/499",
    dir: "1",
    radius: "4px 4px 0 0",
    lines: ["Sign up for Glass in seconds."],
    icon: "/hiw/m-icon-1.svg",
    screen: "/hiw/m-step-1.webp",
    screenAlt:
      "The Glass Create Your Account screen with an email address field and a Continue button",
    framePos: { left: "50.000%", top: "10.903%", width: "45.066%", height: "97.274%" },
    screenPos: { left: "4.380%", top: "4.203%", width: "91.241%", height: "87.391%" },
  },
  {
    ix: "53.947%",
    ar: "467/494",
    dir: "-1",
    radius: "12px 12px 0 0",
    lines: ["Accept Your Community", "Invite."],
    icon: "/hiw/m-icon-2.svg",
    screen: "/hiw/m-step-2.webp",
    screenAlt:
      "The Glass Notifications screen showing an invitation to join the Arsenal Club Fans community, with Accept and Decline buttons",
    framePos: { left: "4.276%", top: "11.755%", width: "42.352%", height: "96.422%" },
    screenPos: { left: "4.660%", top: "4.240%", width: "90.680%", height: "87.279%" },
  },
  {
    className: "hiw-scene--auto-pay",
    ix: "3.454%",
    ar: "1047/456",
    dir: "1",
    lines: ["Automate Your Dues. Never Miss A Payment."],
    icon: cldUrl("glass/hiw/member-auto-pay-icon", { format: "svg" }),
    screen: cldUrl("glass/hiw/member-auto-pay", { quality: "auto:best" }),
    screenAlt: "An ₦8,500 monthly Annual Hackathon Fee with Auto-Pay turned on",
    framePos: { left: "50%", top: "31.973%", width: "45.230%", height: "45.424%" },
    screenPos: { left: "4.364%", top: "9.001%", width: "91.273%", height: "81.998%" },
  },
];

const COUNT = STEPS.length;
const AUTO_PAY_BACKGROUND = cldUrl("glass/hiw/member-auto-pay-background");

export default function MemberHowItWorks() {
  const navigate = useNavigate();
  const { trackRef, active, started } = useScrollSteps(COUNT);
  const onCtaClick = () => goToApp("/sign-up", navigate);

  return (
    <section
      className="mx-auto w-full max-w-[1216px] px-5 py-[clamp(48px,8vw,104px)]"
      id="how-it-works"
    >
      <div className="text-center mb-12 max-[761px]:mb-8">
        <div className="mb-5 flex justify-center">
          <span className="inline-flex items-center border border-brand-deep/25 text-brand-deep text-[13px] font-medium px-5 py-2 rounded-full">
            How We Work
          </span>
        </div>

        <h2 className="text-balance text-[clamp(26px,5vw,58px)] font-bold text-brand-ink leading-[1.15] tracking-[-0.02em] mb-4">
          Launch Transparent Payments in Minutes
        </h2>

        <p
          className="text-[clamp(15px,2vw,17px)] text-black/60 mx-auto leading-[1.7]"
          style={{ maxWidth: "720px" }}
        >
          Set up your community, link member payment methods, and let Glass handle the rest.
        </p>
      </div>

      {/* Tall track → sticky pin → card. The pin holds the card
          in place while the steps change on scroll. */}
      <div ref={trackRef} className="hiw-track" style={{ "--hiw-steps": COUNT }}>
        <div className="hiw-pin">
          <div className="hiw-slot">
            <div
              className={`hiw-card hiw-card--members${started ? " is-in" : ""}`}
              role="group"
              aria-roledescription="carousel"
              aria-label={`How it works, step ${active + 1} of ${COUNT}`}
              style={{ "--hiw-auto-pay-bg": `url("${AUTO_PAY_BACKGROUND}")` }}
            >
              {STEPS.map((step, i) => (
                <article
                  key={step.screen}
                  className={`hiw-scene${step.className ? ` ${step.className}` : ""}${started && i === active ? " is-active" : ""}`}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${COUNT}`}
                  aria-hidden={i !== active}
                  style={{
                    "--ix": step.ix,
                    "--ar": step.ar,
                    "--dir": step.dir,
                    "--hiw-r": step.radius,
                  }}
                >
                  <div className="hiw-info">
                    <div className="hiw-ico">
                      <img src={step.icon} alt="" width="72" height="72" aria-hidden="true" />
                    </div>
                    <h3 aria-label={step.lines.join(" ")}>
                      {step.lines.map((line) => (
                        <span key={line} className="hiw-ln">
                          <span>{line}</span>
                        </span>
                      ))}
                    </h3>
                  </div>
                  <div className="hiw-frame" style={step.framePos}>
                    <div className="hiw-screen" style={step.screenPos}>
                      <img src={step.screen} alt={step.screenAlt} decoding="async" />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-16 flex justify-center max-[761px]:mt-10">
        <motion.button
          onClick={onCtaClick}
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.97 }}
          className="relative inline-flex items-center gap-3 rounded-sm bg-[#002fa7] px-8 py-4 text-[14px] font-bold text-white shadow-2xl shadow-[#002fa7]/25"
        >
          <motion.span
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full"
            whileHover={{ translateX: "250%" }}
            transition={{ duration: 0.5 }}
          />
          <span className="relative z-10">Join Glass</span>
          <motion.svg
            className="relative z-10"
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            animate={{ x: [0, 4, 0] }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </motion.svg>
        </motion.button>
      </div>
    </section>
  );
}
