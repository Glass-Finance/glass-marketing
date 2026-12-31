import "@fontsource/outfit/latin-400.css";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import BlurText from "../ui/BlurText";
import { cldUrl, cldSrcSet } from "../../lib/cloudinary";
import { LandingCta } from "../ui/LandingCta";
import GlassMark from "./GlassMark";

const ICON_WIDTHS = [66, 132, 198];
const LOGO_WIDTHS = [34, 68, 102];

const icon1 = {
  src: cldUrl("glass/cta/icon1", { width: 132 }),
  srcSet: cldSrcSet("glass/cta/icon1", ICON_WIDTHS),
};
const icon2 = {
  src: cldUrl("glass/cta/icon2", { width: 132 }),
  srcSet: cldSrcSet("glass/cta/icon2", ICON_WIDTHS),
};
const icon3 = {
  src: cldUrl("glass/cta/icon3", { width: 132 }),
  srcSet: cldSrcSet("glass/cta/icon3", ICON_WIDTHS),
};
const icon4 = {
  src: cldUrl("glass/cta/icon4", { width: 132 }),
  srcSet: cldSrcSet("glass/cta/icon4", ICON_WIDTHS),
};
const icon5 = {
  src: cldUrl("glass/cta/icon5", { width: 132 }),
  srcSet: cldSrcSet("glass/cta/icon5", ICON_WIDTHS),
};
const icon6 = {
  src: cldUrl("glass/cta/icon6", { width: 132 }),
  srcSet: cldSrcSet("glass/cta/icon6", ICON_WIDTHS),
};
const logo = {
  src: cldUrl("glass/cta/ctalogo", { width: 68 }),
  srcSet: cldSrcSet("glass/cta/ctalogo", LOGO_WIDTHS),
};
const waves = {
  src: cldUrl("glass/cta/organizations-waves", { width: 1216 }),
  srcSet: cldSrcSet("glass/cta/organizations-waves", [640, 960, 1216]),
  fallback: "/cta/organizations-waves.png",
};
const waveArrow = cldUrl("glass/cta/organizations-arrow", { format: "svg" });
const waveArrowFallback = "/cta/organizations-arrow.svg";

function loadArtworkFallback(image, fallback) {
  if (image.getAttribute("src") === fallback) return;
  image.removeAttribute("srcset");
  image.src = fallback;
}

/* ─── Icon layout config ───────────────────────────────────────────── */
const icons = [
  /* ── LEFT SIDE ── */
  {
    id: "soccer",
    img: icon1,
    /* top-left — further out */
    style: { top: "8%", left: "4.5%" },
    size: 62,
    delay: 0,
    floatAmp: 7,
    floatPeriod: 3400,
    entranceFrom: { x: -32, y: -14 },
  },
  {
    id: "hoop",
    img: icon2,
    /* mid-left — CLOSER to text */
    style: { top: "50%", left: "11%", transform: "translateY(-50%)" },
    size: 66,
    delay: 0.5,
    floatAmp: 8,
    floatPeriod: 3100,
    entranceFrom: { x: -28, y: 0 },
  },
  {
    id: "people",
    img: icon3,
    /* bottom-left — further out */
    style: { bottom: "8%", left: "4.5%" },
    size: 60,
    delay: 1.0,
    floatAmp: 6,
    floatPeriod: 3700,
    entranceFrom: { x: -32, y: 14 },
  },

  /* ── RIGHT SIDE ── */
  {
    id: "bible",
    img: icon4,
    /* top-right — further out */
    style: { top: "8%", right: "4.5%" },
    size: 62,
    delay: 0.25,
    floatAmp: 7,
    floatPeriod: 3200,
    entranceFrom: { x: 32, y: -14 },
  },
  {
    id: "runner",
    img: icon5,
    /* mid-right — CLOSER to text */
    style: { top: "50%", right: "11%", transform: "translateY(-50%)" },
    size: 66,
    delay: 0.75,
    floatAmp: 8,
    floatPeriod: 2900,
    entranceFrom: { x: 28, y: 0 },
  },
  {
    id: "grad",
    img: icon6,
    /* bottom-right — further out */
    style: { bottom: "8%", right: "4.5%" },
    size: 60,
    delay: 1.25,
    floatAmp: 6,
    floatPeriod: 3500,
    entranceFrom: { x: 32, y: 14 },
  },
];

/* ─── FloatingIcon ─────────────────────────────────────────────────── */
function FloatingIcon({ icon, inView }) {
  const elRef = useRef(null);
  const rafRef = useRef(null);
  const startRef = useRef(null);

  useEffect(() => {
    if (!inView || !elRef.current) return;
    const el = elRef.current;

    /* Entrance: slide in from edge, spring easing */
    el.style.transition = "none";
    el.style.transform = `${icon.style.transform || ""} translate(${icon.entranceFrom.x}px, ${icon.entranceFrom.y}px) scale(0.84)`;

    const entranceDelay = icon.delay * 1000 + 100;

    const t1 = setTimeout(() => {
      el.style.transition = `transform 0.75s cubic-bezier(0.22,1,0.36,1)`;
      el.style.transform = `${icon.style.transform || ""} translate(0,0) scale(1)`;
    }, entranceDelay);

    /* Float loop starts after entrance settles */
    const t2 = setTimeout(() => {
      el.style.transition = "none";
      startRef.current = null;

      const loop = (ts) => {
        if (!startRef.current) startRef.current = ts;
        const elapsed = (ts - startRef.current) / icon.floatPeriod;
        const dy = Math.sin(elapsed * Math.PI * 2) * icon.floatAmp;

        /* Preserve the original transform (e.g. translateY(-50%)) + add float */
        if (icon.style.transform?.includes("translateY(-50%)")) {
          el.style.transform = `translateY(calc(-50% + ${dy.toFixed(2)}px)) scale(1)`;
        } else {
          el.style.transform = `translate(0, ${dy.toFixed(2)}px) scale(1)`;
        }

        rafRef.current = requestAnimationFrame(loop);
      };
      rafRef.current = requestAnimationFrame(loop);
    }, entranceDelay + 820);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      startRef.current = null;
    };
    // `icon` is a stable object from the static `icons` config array (see
    // below) -- it's the same reference for this component's whole
    // lifetime, so its sub-fields never actually change after mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  /* Build position style without transform (handled by JS) */
  const { transform: _omit, ...posStyle } = icon.style;

  return (
    <div
      className="absolute z-[2] will-change-transform"
      style={{
        width: `clamp(30px, 8vw, ${icon.size}px)`,
        height: `clamp(30px, 8vw, ${icon.size}px)`,
        ...posStyle,
        /* initial state — invisible until entrance fires */
        transform: `${icon.style.transform || ""} translate(${icon.entranceFrom.x}px, ${icon.entranceFrom.y}px) scale(0.84)`,
      }}
      ref={elRef}
    >
      <img
        src={icon.img.src}
        srcSet={icon.img.srcSet}
        sizes={`clamp(30px, 8vw, ${icon.size}px)`}
        alt=""
        draggable={false}
        className="w-full h-full object-contain block"
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}

/* ─── CTASection ───────────────────────────────────────────────────── */
export default function CTASection({
  appearance = "floating-icons",
  headline,
  subtext,
  buttonLabel,
  onButtonClick,
  buttonHoverVariant = "magnetic",
  buttonDisabled = false,
}) {
  const sectionRef = useRef(null);
  const cardRef = useRef(null);
  const btnRef = useRef(null);
  const [inView, setInView] = useState(false);

  /* Section enters viewport */
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.18 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* Card drops in */
  useEffect(() => {
    if (!inView || !cardRef.current) return;
    const card = cardRef.current;
    card.style.transform = "translateY(44px)";
    card.style.transition = "transform 0.85s cubic-bezier(0.22,1,0.36,1)";
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        card.style.transform = "translateY(0)";
      }),
    );
  }, [inView]);

  /* Button bounces in */
  useEffect(() => {
    if (!inView || !btnRef.current) return;
    const btn = btnRef.current;
    btn.style.transform = "scale(0.88)";
    btn.style.transition = "transform 0.65s cubic-bezier(0.34,1.56,0.64,1) 700ms";
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        btn.style.transform = "scale(1)";
      }),
    );

    const t = setTimeout(() => {
      if (btnRef.current) {
        btnRef.current.style.transition =
          "transform 0.22s cubic-bezier(0.22,1,0.36,1), box-shadow 0.22s ease";
      }
    }, 1500);

    return () => clearTimeout(t);
  }, [inView]);

  const magnetic = buttonHoverVariant === "magnetic";
  const withWaves = appearance === "waves";
  const buttonShadow = withWaves
    ? "0 4px 20px 2px rgba(255,255,255,0.3)"
    : "0 4px 20px rgba(0,0,0,0.25)";

  return (
    <section ref={sectionRef} className="landing-section relative isolate overflow-hidden">
      <div
        ref={cardRef}
        className={`landing-container relative flex flex-col items-center justify-center overflow-hidden rounded-3xl text-center ${
          withWaves
            ? "min-h-[clamp(340px,43.7vw,532px)] bg-[#001f6e] px-6 py-12"
            : "min-h-[300px] bg-brand-navy [padding:clamp(40px,7vw,88px)_clamp(24px,10vw,200px)]"
        }`}
      >
        {withWaves ? (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <img
              src={waves.src}
              srcSet={waves.srcSet}
              sizes="(min-width: 1265px) 1217px, calc(100vw - 48px)"
              onError={({ currentTarget }) => loadArtworkFallback(currentTarget, waves.fallback)}
              alt=""
              width="1216"
              height="532"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover object-right sm:object-center"
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,#001f6e1a_0%,#001f6e_27.034%,#001f6e_60.248%,#001f6e1a_100%)]" />
          </div>
        ) : (
          icons.map((icon) => <FloatingIcon key={icon.id} icon={icon} inView={inView} />)
        )}

        {withWaves ? (
          <GlassMark alt="Glass" className="relative z-[5] mb-6 h-[49px] w-[56px]" />
        ) : (
          <div className="relative z-[5] mb-[18px]">
            <img
              src={logo.src}
              srcSet={logo.srcSet}
              sizes="34px"
              alt="Glass"
              className="size-[34px] object-contain opacity-[0.88]"
              loading="lazy"
              decoding="async"
            />
          </div>
        )}

        <h2
          className={`relative z-[5] font-bold text-white ${
            withWaves
              ? "mb-1 max-w-[838px] text-[clamp(28px,4.6vw,56px)] leading-[1.2]"
              : "mb-3.5 max-w-[580px] text-[clamp(24px,4.5vw,52px)] leading-[1.1] tracking-[-0.02em]"
          }`}
        >
          <BlurText
            text={headline}
            animateBy="words"
            direction="top"
            delay={55}
            stepDuration={0.4}
            centered
          />
        </h2>

        <p
          className={`relative z-[5] ${
            withWaves
              ? "mb-6 text-[clamp(14px,1.5vw,18px)] leading-[1.35] text-white/60 [font-family:Outfit,sans-serif]"
              : "mb-9 text-[clamp(13px,3vw,16px)] leading-[1.6] text-white/52"
          }`}
        >
          {subtext}
        </p>

        {magnetic ? (
          <LandingCta
            ref={btnRef}
            onClick={onButtonClick}
            loading={buttonDisabled}
            radius="sm"
            className={`relative z-[5] ${withWaves ? "h-12! rounded-[2px]! bg-white! px-6! text-sm!" : ""}`}
            style={{
              boxShadow: buttonShadow,
              transition: "transform 0.18s cubic-bezier(0.22,1,0.36,1), box-shadow 0.18s ease",
            }}
            onMouseMove={(e) => {
              const btn = e.currentTarget;
              const r = btn.getBoundingClientRect();
              const cx = r.left + r.width / 2;
              const cy = r.top + r.height / 2;
              const dx = ((e.clientX - cx) / (r.width / 2)) * 10;
              const dy = ((e.clientY - cy) / (r.height / 2)) * 6;
              btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) scale(1.04)`;
              btn.style.boxShadow =
                "0 14px 40px rgba(0,0,0,0.35), 0 0 0 3px rgba(255,255,255,0.15)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translate(0,0) scale(1)";
              e.currentTarget.style.boxShadow = buttonShadow;
            }}
          >
            {buttonLabel}
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{
                duration: 1.4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="inline-flex items-center"
            >
              {withWaves ? (
                <img
                  src={waveArrow}
                  onError={({ currentTarget }) =>
                    loadArtworkFallback(currentTarget, waveArrowFallback)
                  }
                  alt=""
                  width="16"
                  height="16"
                />
              ) : (
                <ArrowRight className="size-4" aria-hidden="true" />
              )}
            </motion.span>
          </LandingCta>
        ) : (
          <LandingCta
            ref={btnRef}
            onClick={onButtonClick}
            loading={buttonDisabled}
            radius="sm"
            className="relative z-[5]"
            style={{
              boxShadow: "0 4px 20px rgba(0,0,0,0.25)",
              transition: "transform 0.2s ease, box-shadow 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-4px) scale(1.03)";
              e.currentTarget.style.boxShadow =
                "0 14px 40px rgba(0,0,0,0.35), 0 0 0 3px rgba(255,255,255,0.15)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0) scale(1)";
              e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.25)";
            }}
          >
            {buttonLabel}
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{
                duration: 1.4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="inline-flex items-center"
            >
              <ArrowRight className="w-4 h-4" />
            </motion.span>
          </LandingCta>
        )}
      </div>
    </section>
  );
}
