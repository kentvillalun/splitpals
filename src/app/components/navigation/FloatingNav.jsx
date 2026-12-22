"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { XMarkIcon, Bars3Icon } from "@heroicons/react/24/outline";
import { AnimatePresence, animate, motion, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];
const FOCUS =
  "rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dark";
const LINKS = [
  { id: "how", label: "How it works" },
  { id: "corgi", label: "Why a corgi" },
  { id: "questions", label: "Questions" },
];

export const FloatingNav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const glide = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    // Hand control back the moment the visitor scrolls by themselves.
    const stopGlide = () => glide.current?.stop();
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", stopGlide, { passive: true });
    window.addEventListener("touchstart", stopGlide, { passive: true });
    return () => {
      stopGlide();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", stopGlide);
      window.removeEventListener("touchstart", stopGlide);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const desktop = window.matchMedia("(min-width: 768px)");
    const close = () => setMenuOpen(false);
    const onKey = (e) => e.key === "Escape" && close();
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", close);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", close);
    };
  }, [menuOpen]);

  function goTo(e, id) {
    const section = document.getElementById(id);
    if (!section) return;
    e.preventDefault();
    setMenuOpen(false);
    glide.current?.stop();

    const from = window.scrollY;
    const to = Math.min(
      from + section.getBoundingClientRect().top - 112,
      document.documentElement.scrollHeight - window.innerHeight,
    );
    section.focus({ preventScroll: true });
    if (reduceMotion) return window.scrollTo(0, to);
    glide.current = animate(from, to, {
      duration: Math.min(1.6, 0.7 + Math.abs(to - from) / 5000),
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (y) => window.scrollTo(0, y),
    });
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        aria-hidden="true"
        className={`nav-blur pointer-events-none absolute inset-x-0 top-0 h-28 transition-opacity duration-500 md:h-32 ${
          scrolled && !menuOpen ? "opacity-100" : "opacity-0"
        }`}
      />

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            className="pixels-hero absolute inset-x-0 top-0 flex h-dvh flex-col items-start gap-6 overflow-y-auto px-5 pt-28 pb-10 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            {LINKS.map((link, i) => (
              <motion.a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => goTo(e, link.id)}
                className={`font-display text-4xl font-extrabold text-dark ${FOCUS}`}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE, delay: 0.06 * (i + 1) }}
              >
                {link.label}
              </motion.a>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE, delay: 0.24 }}
            >
              <Link href="/launch" className="landing-button bg-orange-border text-white">
                Try SplitPals free
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <nav
        aria-label="Main"
        className="relative mx-auto flex h-18 max-w-[1240px] items-center justify-between px-5 md:h-20"
      >
        <a
          href="#top"
          onClick={(e) => goTo(e, "top")}
          aria-label="SplitPals, back to top"
          className={FOCUS}
        >
          <Image
            src="/onboarding/logo.svg"
            alt=""
            width={150}
            height={36}
            loading="eager"
            className="h-auto w-[130px] md:w-[150px]"
          />
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => goTo(e, link.id)}
              className={`font-semibold text-dark transition-colors duration-300 hover:text-orange-border ${FOCUS}`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <Link
          href="/launch"
          className="landing-button hidden bg-dark text-white md:inline-flex"
        >
          Try SplitPals free
        </Link>

        <button
          type="button"
          className={`-mr-2 flex size-11 items-center justify-center text-dark md:hidden ${FOCUS}`}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={menuOpen ? "close" : "open"}
              initial={{ opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 90 }}
              transition={{ duration: 0.2, ease: EASE }}
            >
              {menuOpen ? (
                <XMarkIcon className="size-8 stroke-2" />
              ) : (
                <Bars3Icon className="size-8 stroke-2" />
              )}
            </motion.span>
          </AnimatePresence>
        </button>
      </nav>
    </header>
  );
};
