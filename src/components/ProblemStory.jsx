import { useEffect, useRef, useState } from "react";
import ProblemStoryBackdrop from "./ProblemStoryBackdrop";
import chatWallpaper from "../assets/problem/chat-wallpaper.webp";

import { payment } from "../constants/problemPayment";
import { Button } from "./ui/Button";

export function StoryPhone({ title, children, chat = false }) {
  return (
    <div className="story-phone">
      <div className="story-status">
        <span>9:41</span>
        <span>● ▰</span>
      </div>
      <div className="story-app-title">{title}</div>
      <div
        className={chat ? "story-screen story-screen-chat" : "story-screen"}
        style={chat ? { backgroundImage: `url(${chatWallpaper})` } : undefined}
      >
        {children}
      </div>
      <div className="story-home-indicator" />
    </div>
  );
}

export function StoryMessage({ sender, outgoing = false, children }) {
  return (
    <div className={outgoing ? "story-message story-message-outgoing" : "story-message"}>
      {sender && <strong>{sender}</strong>}
      {children}
    </div>
  );
}

export function Reminder() {
  return (
    <StoryMessage sender="Admin">
      <p>Hi everyone! These payments are due Friday.</p>
      <ul className="story-dues">
        <li>
          Monthly dues <b>₦5,000</b>
        </li>
        <li>
          Reunion contribution <b>₦10,000</b>
        </li>
        <li>
          Development levy <b>₦4,000</b>
        </li>
      </ul>
      <p>Please include the contribution name in your transfer description.</p>
    </StoryMessage>
  );
}

export function Receipt() {
  return (
    <div className="story-receipt">
      <span className="story-check">✓</span>
      <span>Transfer successful</span>
      <b>{payment.amount}</b>
      <span>{payment.community}</span>
      <span>
        {payment.contribution} · {payment.reference}
      </span>
    </div>
  );
}

export default function ProblemStory({ heading, description, summary, scenes }) {
  const stage = useRef(null);
  const [scene, setScene] = useState(0);
  const [paused, setPaused] = useState(false);
  const [staticView, setStaticView] = useState(false);
  const position = useRef({ index: 0, remaining: scenes[0].duration });

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const player = stage.current;
    let visible = !("IntersectionObserver" in window);
    let timer;
    let startedAt = 0;

    function stop() {
      if (timer === undefined) return;
      clearTimeout(timer);
      timer = undefined;
      position.current.remaining = Math.max(
        0,
        position.current.remaining - (performance.now() - startedAt),
      );
    }

    function sync() {
      setStaticView(media.matches);
      if (media.matches || paused || !visible || document.hidden) {
        stop();
        return;
      }
      if (timer !== undefined) return;
      startedAt = performance.now();
      timer = setTimeout(() => {
        timer = undefined;
        const index = (position.current.index + 1) % scenes.length;
        position.current = { index, remaining: scenes[index].duration };
        setScene(index);
        sync();
      }, position.current.remaining);
    }

    const observer = visible
      ? null
      : new IntersectionObserver(
          ([entry]) => {
            visible = entry.intersectionRatio >= 0.25;
            sync();
          },
          { threshold: 0.25 },
        );
    observer?.observe(player);
    media.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      stop();
      observer?.disconnect();
      media.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [paused, scenes]);

  const active = staticView ? scenes.length - 1 : scene;
  return (
    <section id="problem" className="landing-section">
      <div className="landing-container">
        <header className="landing-problem-heading mx-auto max-w-[900px] text-center">
          <span className="landing-label inline-flex rounded-full border border-brand-deep/25 px-5 py-2 text-[13px] font-medium text-brand-deep">
            The Problem
          </span>
          <h2 className="landing-h2 text-balance text-[clamp(26px,5vw,58px)] font-bold leading-[1.15] tracking-[-0.02em] text-brand-ink">
            {heading}
          </h2>
          <p className="landing-body mx-auto max-w-[68ch] text-[17px] leading-[1.7] text-black/65">
            {description}
          </p>
        </header>
        <div ref={stage} className="problem-story" data-story-scene={active}>
          <ProblemStoryBackdrop className="absolute inset-0" />
          <div className="story-scene" key={active} role="img" aria-label={summary}>
            <div className="story-composition" aria-hidden="true">
              {scenes[active].content}
            </div>
          </div>
          {!staticView && (
            <Button
              fullWidth={false}
              size="md"
              className="story-playback"
              onClick={() => setPaused(!paused)}
            >
              {paused ? "Play animation" : "Pause animation"}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
