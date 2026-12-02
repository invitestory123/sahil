const garland = "https://media.invitestory.in/rajwada-royale-alt/src/assets/garland.png";
import mkBhatia from "@/assets/mk-bhatia.jpg";
import { invitation } from "@/config/invitation";
import { Reveal } from "./Reveal";

export function InviteText() {
  const { families, invitationNote, couple } = invitation;

  return (
    <section className="relative px-5 py-12">
      <img
        src={garland}
        alt=""
        aria-hidden
        width={1600}
        height={544}
        loading="lazy"
        className="mx-auto mb-8 w-full max-w-sm opacity-90"
      />
      <Reveal className="mx-auto max-w-lg text-center">
        <div className="mb-8 flex flex-col items-center">
          <div className="border-gold/60 bg-paper overflow-hidden rounded-2xl border-2 p-1.5 shadow-[0_14px_34px_-16px_var(--shadow-gold)]">
            <img
              src={mkBhatia}
              alt="MK Bhatia"
              width={480}
              height={726}
              loading="lazy"
              className="aspect-[2/3] w-36 rounded-xl object-cover object-center sm:w-44"
            />
          </div>
          <p className="font-display text-maroon mt-3 text-base tracking-wide sm:text-lg">
            With MK Bhatia’s Blessings
          </p>
          <div className="via-gold/50 mt-4 h-px w-28 bg-gradient-to-r from-transparent to-transparent" />
        </div>

        <p className="font-body text-ink/80 text-sm leading-7">{families.groomSide.parents}</p>
        <p className="font-body text-ink/60 mt-2 text-xs leading-6 italic">{families.groomSide.line}</p>
        <p className="font-script text-maroon mt-3 text-3xl">{couple.groom}</p>

        <p className="font-kicker text-gold my-4 text-[0.62rem] tracking-[0.4em] uppercase">and</p>

        <p className="font-body text-ink/80 text-sm leading-7">{families.brideSide.parents}</p>
        <p className="font-body text-ink/60 mt-2 text-xs leading-6 italic">{families.brideSide.line}</p>
        <p className="font-script text-maroon mt-3 text-3xl">{couple.bride}</p>

        <div className="border-gold/30 bg-paper/60 mt-8 rounded-3xl border px-6 py-6">
          <p className="font-body text-ink/75 text-sm leading-7">{invitationNote}</p>
          <p className="font-kicker text-gold mt-4 text-[0.6rem] tracking-[0.3em] uppercase">
            {couple.hashtag}
          </p>
        </div>
      </Reveal>
    </section>
  );
}
