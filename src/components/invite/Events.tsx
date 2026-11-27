import { CalendarPlus, Clock, MapPin } from "lucide-react";
import { invitation, type InviteEvent } from "@/config/invitation";
import { formatEventDate, formatEventTime, googleCalendarUrl } from "@/lib/invite-utils";
import { Reveal } from "./Reveal";

// Group all events by formatted date string
const groupedEvents = invitation.events.reduce<Record<string, InviteEvent[]>>((acc, event) => {
  const dateKey = formatEventDate(event.startsAt);
  if (!acc[dateKey]) acc[dateKey] = [];
  acc[dateKey].push(event);
  return acc;
}, {});

export function Events() {
  return (
    <section id="events" className="relative px-5 py-16">
      <Reveal className="mx-auto mb-10 max-w-md text-center">
        <p className="font-kicker text-gold text-[0.68rem] tracking-[0.42em] uppercase">
          The celebration
        </p>
        <h2 className="font-display text-maroon mt-3 text-3xl sm:text-4xl">
          Wedding Timeline
        </h2>
        <p className="font-body text-ink/70 mt-2 text-sm">
          Join us for the ceremonies and festivities
        </p>
      </Reveal>

      <div className="mx-auto max-w-lg space-y-10">
        {Object.entries(groupedEvents).map(([dateLabel, dayEvents], dayIndex) => (
          <div key={dateLabel} className="space-y-4">
            <Reveal delay={dayIndex * 0.05}>
              <div className="flex items-center gap-3">
                <span className="via-gold/50 h-px flex-1 bg-gradient-to-r from-transparent to-transparent" />
                <span className="font-kicker text-gold border-gold/40 bg-paper/90 rounded-full border px-4 py-1.5 text-xs font-semibold tracking-[0.25em] uppercase shadow-sm">
                  {dateLabel}
                </span>
                <span className="via-gold/50 h-px flex-1 bg-gradient-to-r from-transparent to-transparent" />
              </div>
            </Reveal>

            <div className="grid gap-4">
              {dayEvents.map((event, i) => (
                <Reveal key={event.key} delay={(dayIndex * 2 + i) * 0.04}>
                  <article className="border-gold/25 bg-paper/80 rounded-3xl border px-5 py-5 shadow-[0_18px_40px_-34px_var(--shadow-gold)] transition-transform duration-300 hover:scale-[1.01]">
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
                    <h3 className="font-display text-maroon mt-2 text-2xl sm:text-3xl">{event.name}</h3>

                    <p className="font-body text-ink/75 mt-3 flex items-center gap-2 text-sm">
                      <Clock className="text-gold size-3.5 shrink-0" aria-hidden />
                      {formatEventTime(event.startsAt)}
                    </p>
                    <p className="font-body text-ink/75 mt-1.5 flex items-start gap-2 text-sm">
                      <MapPin className="text-gold mt-0.5 size-3.5 shrink-0" aria-hidden />
                      <span>
                        {event.venue} · {event.address}
                      </span>
                    </p>

                    {event.note ? (
                      <p className="font-body text-ink/60 mt-3 text-xs italic">{event.note}</p>
                    ) : null}

                    {event.dressCode ? (
                      <p className="font-body text-ink/65 mt-2 text-xs">
                        <span className="font-semibold text-ink/80">Dress Code:</span> {event.dressCode}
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
                      className="text-gold font-kicker mt-4 inline-flex items-center gap-1.5 text-[0.62rem] tracking-[0.24em] uppercase underline-offset-4 hover:underline"
                    >
                      <CalendarPlus className="size-3.5" aria-hidden />
                      Add to Google Calendar
                    </a>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
