import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useScrolled } from "../hooks/useScrolled";
import { profile } from "../data/profile";
import { navItems } from "../lib/sections";
import { cn } from "../lib/utils";
import Container from "./Container";
import { GithubIcon } from "./icons";
import Portrait from "./Portrait";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Navbar() {
  const scrolled = useScrolled(24);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -64, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [...EASE] }}
        className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-5"
      >
        <div
          className={cn(
            "relative mx-auto max-w-7xl rounded-2xl transition-all duration-300",
            scrolled
              ? "border border-line bg-void/80 shadow-[0_16px_48px_rgba(0,0,0,0.45)] backdrop-blur-xl"
              : "border border-white/[0.06] bg-void/40 backdrop-blur-lg"
          )}
        >
          <nav
            aria-label="Primary"
            className="flex h-16 items-center justify-between gap-4 px-4 sm:h-[68px] sm:px-5"
          >
            <Link to="/" className="group flex items-center gap-3" aria-label="Khalid Hasan Shafi — home">
              <Portrait
                eager
                className="h-9 w-9 rounded-full object-cover ring-1 ring-cyan-400/40 transition-shadow group-hover:shadow-[0_0_16px_rgba(34,211,238,0.4)]"
              />
              <span className="leading-tight">
                <span className="block text-[15px] font-semibold tracking-tight text-ink">
                  Khalid Hasan Shafi
                </span>
                <span className="block font-mono text-[10px] tracking-[0.22em] text-faint uppercase">
                  Laravel Full-Stack Dev
                </span>
              </span>
            </Link>

            <ul className="hidden items-center gap-0.5 lg:flex">
              {navItems.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === "/"}
                    className={({ isActive }) =>
                      cn(
                        "relative rounded-md px-3 py-2 text-sm transition-colors",
                        isActive ? "text-ink" : "text-muted hover:text-ink"
                      )
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {item.label}
                        <span
                          className={cn(
                            "absolute inset-x-3 -bottom-px h-px bg-accent transition-all duration-300",
                            isActive ? "opacity-100" : "opacity-0"
                          )}
                          aria-hidden="true"
                        />
                        {isActive ? (
                          <motion.span
                            layoutId="nav-pill"
                            className="absolute inset-0 -z-10 rounded-md bg-white/[0.05]"
                            transition={{ duration: 0.35, ease: [...EASE] }}
                            aria-hidden="true"
                          />
                        ) : null}
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2.5">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="card-line hidden h-10 w-10 items-center justify-center rounded-lg bg-panel/60 text-muted transition-colors hover:border-cyan-400/40 hover:text-accent sm:inline-flex"
              >
                <GithubIcon className="h-[18px] w-[18px]" />
              </a>
              <Link
                to="/contact"
                className="hidden h-10 items-center gap-1.5 rounded-lg bg-accent px-5 text-sm font-semibold text-[#04121a] transition-all hover:bg-cyan-300 hover:shadow-[0_0_28px_rgba(34,211,238,0.35)] sm:inline-flex"
              >
                Let&apos;s Talk
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close menu" : "Open menu"}
                className="card-line inline-flex h-10 w-10 items-center justify-center rounded-lg bg-panel/60 text-ink lg:hidden"
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </nav>
          {!reduce ? (
            <motion.span
              style={{ scaleX: progress }}
              className="absolute inset-x-5 bottom-1.5 h-[2px] origin-left rounded-full bg-gradient-to-r from-cyan-400/70 via-cyan-400/40 to-teal-300/50"
              aria-hidden="true"
            />
          ) : null}
        </div>
      </motion.header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-void/95 backdrop-blur-xl lg:hidden"
          >
            <Container className="flex h-full flex-col pt-24 pb-10">
              <ul className="flex flex-col gap-1 overflow-y-auto">
                {navItems.map((item, i) => (
                  <motion.li
                    key={item.to}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.04, duration: 0.4, ease: [...EASE] }}
                  >
                    <NavLink
                      to={item.to}
                      end={item.to === "/"}
                      onClick={() => setOpen(false)}
                      className={({ isActive }) =>
                        cn(
                          "flex items-center justify-between rounded-xl border px-5 py-3.5 transition-colors",
                          isActive
                            ? "border-cyan-400/30 bg-cyan-400/[0.07] text-ink"
                            : "border-transparent text-muted hover:border-line hover:text-ink"
                        )
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span className="flex items-center gap-4">
                            <span className="font-mono text-xs text-faint">
                              0{i + 1}
                            </span>
                            <span className="text-lg font-semibold">{item.label}</span>
                          </span>
                          <span
                            className={cn(
                              "h-1.5 w-1.5 rounded-full",
                              isActive ? "bg-accent shadow-[0_0_12px_rgba(34,211,238,0.8)]" : "bg-faint/40"
                            )}
                            aria-hidden="true"
                          />
                        </>
                      )}
                    </NavLink>
                  </motion.li>
                ))}
              </ul>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.4, ease: [...EASE] }}
                className="mt-auto flex gap-3 pt-8"
              >
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="card-line flex h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-panel/60 text-sm font-medium text-ink"
                >
                  <GithubIcon className="h-4 w-4" /> GitHub
                </a>
                <Link
                  to="/contact"
                  onClick={() => setOpen(false)}
                  className="flex h-12 flex-1 items-center justify-center gap-1.5 rounded-lg bg-accent text-sm font-semibold text-[#04121a]"
                >
                  Let&apos;s Talk <ArrowUpRight className="h-4 w-4" />
                </Link>
              </motion.div>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
