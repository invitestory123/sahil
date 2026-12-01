import { motion, useScroll, useTransform } from "motion/react";
import { useRef, useEffect, useState, lazy, Suspense } from "react";
import { ChevronDown } from "lucide-react";
import couple from "@/assets/couple.png";
const floral = "https://media.invitestory.in/rajwada-royale-alt/src/assets/floral-corner.png";
const lantern = "https://media.invitestory.in/rajwada-royale-alt/src/assets/lantern.png";
import { invitation } from "@/config/invitation";

const Aurora = lazy(() => import("@/components/Aurora"));

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [mounted, setMounted] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const floralY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const coupleY = useTransform(scrollYProgress, [0, 1], [0, -40]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setMounted(true);
  }, []);

  return (
    <section ref={ref} className="relative isolate overflow-hidden px-4 pt-10 pb-16 sm:pt-16">
      {mounted ? (
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 opacity-45">
          <Suspense fallback={null}>
            <Aurora colorStops={["#C9A84C", "#F3D9C6", "#7B1E2B"]} amplitude={0.75} blend={0.6} speed={0.5} />
          </Suspense>
        </div>
      ) : null}

      <motion.img
        src={lantern}
        alt=""
        aria-hidden
        width={624}
        height={1088}
        className="lantern-sway pointer-events-none absolute -top-6 left-2 w-16 origin-top sm:w-24"
      />
      <motion.img
        src={lantern}
        alt=""
        aria-hidden
        width={624}
        height={1088}
        className="lantern-sway-slow pointer-events-none absolute -top-10 right-2 w-14 origin-top sm:w-20"
      />

      <div className="relative mx-auto max-w-md">
        <div className="arch-frame relative px-6 pt-14 pb-8 text-center sm:px-10 sm:pt-20">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="font-kicker text-ink text-[0.68rem] font-medium tracking-[0.22em] uppercase sm:text-xs"
          >
            Join us in celebrating the wedding of
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-maroon mt-4 text-[2rem] leading-tight tracking-[0.08em] whitespace-nowrap uppercase sm:text-5xl"
          >
            SAHIL
            <span className="font-display text-gold mx-2.5 text-2xl sm:mx-3 sm:text-4xl">&amp;</span>
            LINH
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ delay: 1, duration: 0.9 }}
            className="via-gold mx-auto mt-5 h-px w-40 bg-gradient-to-r from-transparent to-transparent"
          />

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.15, duration: 0.8 }}
            className="mt-5 flex items-center justify-center gap-3 whitespace-nowrap sm:gap-4"
          >
            <span className="font-kicker text-ink/80 text-[0.66rem] font-medium tracking-[0.26em] uppercase">
              January
            </span>
            <span className="border-gold/60 font-display text-maroon border-x px-3 text-xl whitespace-nowrap sm:px-4 sm:text-2xl">
              15th &amp; 16th
            </span>
            <span className="font-kicker text-ink/80 text-[0.66rem] font-medium tracking-[0.26em] uppercase">
              2027
            </span>
          </motion.div>

          <motion.img
            src={couple}
            alt={`Illustrated wedding portrait of ${invitation.couple.groom} and ${invitation.couple.bride}`}
            width={912}
            height={1200}
            style={{ y: coupleY }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 mx-auto mt-6 w-[86%] max-w-xs drop-shadow-[0_18px_28px_var(--shadow-gold)]"
          />

          <motion.img
            src={floral}
            alt=""
            aria-hidden
            width={912}
            height={912}
            style={{ y: floralY }}
            className="pointer-events-none absolute -bottom-6 -left-6 w-40 opacity-95 sm:w-52"
          />
          <motion.img
            src={floral}
            alt=""
            aria-hidden
            width={912}
            height={912}
            style={{ y: floralY }}
            className="pointer-events-none absolute -right-6 -bottom-6 w-40 scale-x-[-1] opacity-95 sm:w-52"
          />
        </div>
      </div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
        className="text-gold mt-10 flex justify-center"
      >
        <ChevronDown className="size-6" aria-hidden />
      </motion.div>
    </section>
  );
}
