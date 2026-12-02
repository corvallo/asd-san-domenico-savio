import { useMemo, useState } from 'react';
import FullCalendar from '@fullcalendar/react';
import listPlugin from '@fullcalendar/list';
import itLocale from '@fullcalendar/core/locales/it';
import { tv } from 'tailwind-variants';
import type { CalendarCategory, ClubEvent } from '~/entities/event';

const activityCalendarStyles = tv({
  slots: {
    root: `
      flex
      flex-col

      gap-6
    `,
    filters: `
      flex
      flex-wrap

      gap-2
    `,
    chip: `
      inline-flex
      items-center

      gap-2
      px-4
      py-2

      text-sm
      font-medium

      rounded-full
      border

      transition-opacity

      cursor-pointer

      aria-pressed:bg-card
      aria-[pressed=false]:opacity-50
    `,
    dot: `
      size-3
    `,
    calendar: `
      [&_.fc]:[--fc-border-color:var(--border)]
      [&_.fc]:[--fc-page-bg-color:var(--background)]
      [&_.fc]:[--fc-neutral-bg-color:var(--muted)]
      [&_.fc]:[--fc-list-event-hover-bg-color:var(--muted)]
      [&_.fc]:[--fc-today-bg-color:color-mix(in_oklch,var(--gold)_20%,transparent)]
      [&_.fc]:[--fc-button-bg-color:var(--card)]
      [&_.fc]:[--fc-button-text-color:var(--card-foreground)]
      [&_.fc]:[--fc-button-border-color:var(--border)]
      [&_.fc]:[--fc-button-hover-bg-color:var(--muted)]
      [&_.fc]:[--fc-button-hover-border-color:var(--border)]
      [&_.fc]:[--fc-button-active-bg-color:var(--gold)]
      [&_.fc]:[--fc-button-active-border-color:var(--gold)]

      [&_.fc-button-active]:text-gold-foreground!
      [&_.fc-toolbar]:flex-wrap
      [&_.fc-toolbar]:gap-3
      [&_.fc-toolbar-title]:text-xl
      [&_.fc-toolbar-title]:capitalize
      [&_.fc-list]:rounded-3xl
      [&_.fc-list]:overflow-hidden
      [&_.fc-list-day-cushion]:capitalize
      [&_.fc-list-day-cushion]:font-semibold
      [&_.fc-list-event-time]:text-muted-foreground
      [&_.fc-list-empty]:bg-card
    `,
  },
});

type ActivityCalendarProps = { categories: CalendarCategory[]; events: ClubEvent[] };

/** Weekly agenda of club activities; one toggle per category (each category is its own Google Calendar). */
export const ActivityCalendar = ({ categories, events }: ActivityCalendarProps) => {
  const styles = activityCalendarStyles();
  const [hidden, setHidden] = useState<ReadonlySet<string>>(new Set());

  const colors = useMemo(() => new Map(categories.map((c) => [c.id, c.color])), [categories]);
  const visibleEvents = useMemo(
    () =>
      events
        .filter((e) => e.start && e.category && !hidden.has(e.category))
        .map((e) => ({
          id: e.id,
          title: e.title,
          start: e.start,
          end: e.end,
          allDay: e.allDay,
          color: colors.get(e.category!),
          extendedProps: { place: e.place },
        })),
    [events, hidden, colors],
  );

  const toggle = (id: string) =>
    setHidden((prev) => {
      const next = new Set(prev);
      if (!next.delete(id)) next.add(id);
      return next;
    });

  return (
    <div className={styles.root()}>
      {categories.length > 1 && (
        <div role='group' aria-label='Filtra per categoria' className={styles.filters()}>
          {categories.map((c) => (
            <button
              key={c.id}
              type='button'
              aria-pressed={!hidden.has(c.id)}
              onClick={() => toggle(c.id)}
              className={styles.chip()}
            >
              <svg aria-hidden viewBox='0 0 12 12' className={styles.dot()}>
                <circle cx='6' cy='6' r='6' fill={c.color} />
              </svg>
              {c.label}
            </button>
          ))}
        </div>
      )}
      <div className={styles.calendar()}>
        <FullCalendar
          plugins={[listPlugin]}
          locale={itLocale}
          initialView='listWeek'
          headerToolbar={{ left: 'prev,next today', center: 'title', right: '' }}
          height='auto'
          events={visibleEvents}
          eventDidMount={({ el, event }) => {
            const place = event.extendedProps.place as string;
            if (place) el.title = `${event.title} — ${place}`;
          }}
        />
      </div>
    </div>
  );
};
