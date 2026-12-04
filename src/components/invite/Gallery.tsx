import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CalendarPlus, Clock, X } from "lucide-react";
import { invitation } from "@/config/invitation";
import { formatEventDate, formatEventTime, googleCalendarUrl } from "@/lib/invite-utils";
import { Reveal } from "./Reveal";

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);
  const photos = invitation.gallery;
  const eventByKey = new Map(invitation.events.map((e) => [e.key, e]));

  return (
    <section id="gallery" className="relative py-16">
      <Reveal className="mx-auto mb-8 max-w-md px-5 text-center">
        <p className="font-kicker text-gold text-[0.68rem] tracking-[0.42em] uppercase">
          The celebration
        </p>
        <h2 className="font-display text-maroon mt-3 text-3xl sm:text-4xl">Wedding Timeline</h2>
      </Reveal>

      <div className="scroll-strip flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4">
        {photos.map((photo, i) => {
          const event = eventByKey.get(photo.eventKey);
          return (
            <article
              key={photo.alt}
              className="border-gold/25 bg-paper/80 flex w-[82%] shrink-0 snap-center flex-col overflow-hidden rounded-3xl border shadow-[0_20px_46px_-34px_var(--shadow-gold)] sm:w-[46%]"
            >
              <button
                type="button"
                onClick={() => setActive(i)}
                className="block w-full overflow-hidden transition-transform duration-300 active:scale-[0.99]"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={1024}
                  height={1024}
                  loading="lazy"
                  style={{ objectPosition: photo.objectPosition ?? "50% 30%" }}
                  className="aspect-square w-full object-cover"
                />
              </button>

              {event ? (
                <div className="flex flex-1 flex-col px-5 py-5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-kicker text-gold text-[0.58rem] tracking-[0.3em] uppercase">
                      {formatEventDate(event.startsAt)}
                    </p>
                    <span
                      className="inline-block size-2 rounded-full"
                      style={{ backgroundColor: event.dressCodeColor }}
                      title={`Dress code: ${event.dressCode}`}
                    />
                  </div>
                  <h3 className="font-display text-maroon mt-2 text-2xl">{event.name}</h3>

                  <p className="font-body text-ink/75 mt-2.5 flex items-center gap-2 text-sm">
                    <Clock className="text-gold size-3.5 shrink-0" aria-hidden />
                    {formatEventTime(event.startsAt)}
                  </p>

                  {event.note ? (
                    <p className="font-body text-ink/60 mt-2.5 text-xs leading-5 italic">{event.note}</p>
                  ) : null}

                  {event.dressCode ? (
                    <p className="font-body text-ink/65 mt-2 text-xs">
                      <span className="text-ink/80 font-semibold">Dress Code:</span> {event.dressCode}
                    </p>
                  ) : null}

                  <a
                    href={googleCalendarUrl({
                      title: `${event.name} — ${invitation.couple.monogram}`,
                      startsAt: event.startsAt,
                      durationMinutes: event.durationMinutes,
                      location: `${event.venue}, ${event.address}`,
                      description: event.note ?? "",
                    })}
                    target="_blank"
                    rel="noreferrer"
                    className="text-gold font-kicker mt-auto pt-4 inline-flex items-center gap-1.5 text-[0.62rem] tracking-[0.24em] uppercase underline-offset-4 hover:underline"
                  >
                    <CalendarPlus className="size-3.5" aria-hidden />
                    Add to Google Calendar
                  </a>
                </div>
              ) : null}
            </article>
          );
        })}
      </div>

      <AnimatePresence>
        {active !== null ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="bg-maroon/85 fixed inset-0 z-50 flex items-center justify-center p-5 backdrop-blur-sm"
            onClick={() => setActive(null)}
            role="dialog"
            aria-modal="true"
            aria-label={photos[active]!.alt}
          >
            <motion.img
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              src={photos[active]!.src}
              alt={photos[active]!.alt}
              className="max-h-[80vh] w-full max-w-lg rounded-3xl object-contain"
            />
            <button
              type="button"
              aria-label="Close"
              onClick={() => setActive(null)}
              className="text-paper absolute top-5 right-5"
            >
              <X className="size-7" aria-hidden />
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
