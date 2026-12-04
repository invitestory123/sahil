import { motion, useScroll, useTransform } from "motion/react";
import { CheckCircle2, Send } from "lucide-react";
import { type FormEvent, useRef, useState } from "react";
const footerFloral = "https://media.invitestory.in/rajwada-royale-alt/src/assets/footer-floral.jpg";
import { invitation } from "@/config/invitation";

const GOOGLE_FORM_ACTION =
  "https://docs.google.com/forms/d/e/1FAIpQLScBRacxLagqPv1lzxAS3liqU3bbxG6o2jPLlFAvT00yNU9-bg/formResponse";
const GOOGLE_FORM_ENTRY = "entry.1243129845";

export function FooterBlessing() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["14%", "0%"]);

  const [responseText, setResponseText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = responseText.trim();
    if (!trimmed || submitting) return;

    setSubmitting(true);
    setError(null);
    try {
      const body = new URLSearchParams();
      body.append(GOOGLE_FORM_ENTRY, trimmed);
      await fetch(GOOGLE_FORM_ACTION, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: body.toString(),
      });
      setSubmitted(true);
      setResponseText("");
    } catch {
      setError("Could not send your response. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <footer ref={ref} className="relative isolate overflow-hidden pt-20">
      <div className="relative z-10 mx-auto max-w-md px-6 text-center">
        <p className="font-script text-maroon text-4xl">{invitation.couple.monogram}</p>
        <p className="font-body text-ink/75 mt-4 text-sm leading-7">{invitation.closing.blessing}</p>
        <p className="font-kicker text-gold mt-6 text-[0.6rem] tracking-[0.34em] uppercase">
          {invitation.closing.signOff}
        </p>
        <p className="font-display text-maroon mt-1 text-lg">
          {invitation.couple.groom} &amp; {invitation.couple.bride}
        </p>

        <div className="border-gold/30 bg-paper/80 mt-8 rounded-3xl border px-5 py-5 shadow-[0_18px_40px_-32px_var(--shadow-gold)] backdrop-blur-sm">
          {submitted ? (
            <div className="flex flex-col items-center py-2 text-center">
              <CheckCircle2 className="text-gold size-6" aria-hidden />
              <p className="font-body text-ink/80 mt-2 text-sm">
                Thank you! Your response has been recorded.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="text-maroon font-kicker mt-3 text-[0.62rem] tracking-[0.24em] uppercase underline-offset-4 hover:underline"
              >
                Send another response
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3 text-left">
              <textarea
                name={GOOGLE_FORM_ENTRY}
                required
                rows={3}
                value={responseText}
                onChange={(e) => setResponseText(e.target.value)}
                placeholder="Write your RSVP or wishes for Sahil & Linh..."
                aria-label="Your response"
                className="border-gold/35 bg-paper text-ink placeholder:text-ink/45 focus:border-gold focus:ring-gold/30 w-full resize-none rounded-2xl border px-4 py-3 text-sm outline-none focus:ring-2"
              />
              {error ? <p className="text-destructive text-xs">{error}</p> : null}
              <button
                type="submit"
                disabled={submitting || !responseText.trim()}
                className="btn-gold inline-flex w-full items-center justify-center gap-2 px-5 py-2.5 text-xs disabled:opacity-60"
              >
                <Send className="size-3.5" aria-hidden />
                {submitting ? "Sending..." : "Submit"}
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="relative mt-10 h-56 overflow-hidden sm:h-72">
        <motion.img
          aria-hidden
          alt=""
          src={footerFloral}
          width={1600}
          height={912}
          loading="lazy"
          style={{ y: bgY }}
          className="absolute inset-x-0 bottom-0 h-full w-full object-cover object-bottom"
        />
        <div className="from-paper absolute inset-x-0 top-0 h-24 bg-gradient-to-b to-transparent" />
      </div>
      <a
        href="https://www.instagram.com/invitestory.in/"
        target="_blank"
        rel="noreferrer"
        className="mt-3 inline-block text-[10px] uppercase tracking-[0.35em] text-current opacity-70 transition-opacity hover:opacity-100"
      >
        Follow @invitestory.in on Instagram
      </a>
    </footer>
  );
}
