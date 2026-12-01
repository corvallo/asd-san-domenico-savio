import ical from 'node-ical';

import type { ClubEvent } from '../model/types';

/** Public Google Calendar iCal feeds shown in "Calendario attività". */
const CALENDAR_ICS_URLS = [
  'https://calendar.google.com/calendar/ical/309d19f5a72b69a96bf4cccdd8cfb96f98c9d50fd7b3cdc9032e82995a13be5a%40group.calendar.google.com/public/basic.ics',
];

const TIME_ZONE = 'Europe/Rome';
const dateFormat = new Intl.DateTimeFormat('it-IT', { day: 'numeric', month: 'short', timeZone: TIME_ZONE });
const timeFormat = new Intl.DateTimeFormat('it-IT', { hour: '2-digit', minute: '2-digit', timeZone: TIME_ZONE });

type Occurrence = { uid: string; start: Date; allDay: boolean; summary: string; location: string; description: string };

/**
 * Fetches upcoming events (recurrences expanded) from the public Google Calendar feeds at build time.
 * A failing feed is logged and skipped so a Google outage does not break the build.
 */
export async function getCalendarEvents({ days = 90 } = {}): Promise<ClubEvent[]> {
  const from = new Date();
  const to = new Date(from.getTime() + days * 24 * 60 * 60 * 1000);

  const feeds = await Promise.all(
    CALENDAR_ICS_URLS.map(async (url) => {
      try {
        return await ical.async.fromURL(url);
      } catch (error) {
        console.warn(`[calendar] cannot load ${url}:`, error);
        return {};
      }
    }),
  );

  const occurrences: Occurrence[] = [];

  for (const feed of feeds) {
    for (const event of Object.values(feed)) {
      if (event?.type !== 'VEVENT') continue;

      const base = {
        uid: event.uid,
        allDay: event.datetype === 'date',
        summary: text(event.summary),
        location: text(event.location),
        description: text(event.description),
      };

      if (event.rrule) {
        for (const start of event.rrule.between(from, to, true)) {
          const key = start.toISOString().slice(0, 10);
          const override = event.recurrences?.[key];
          const excluded = event.exdate && Object.keys(event.exdate).some((d) => d.startsWith(key));
          if (excluded) continue;
          occurrences.push(
            override
              ? {
                  ...base,
                  start: override.start,
                  summary: text(override.summary) || base.summary,
                  location: text(override.location) || base.location,
                }
              : { ...base, start },
          );
        }
      } else if (event.start >= from && event.start <= to) {
        occurrences.push({ ...base, start: event.start });
      }
    }
  }

  return occurrences
    .sort((a, b) => a.start.getTime() - b.start.getTime())
    .map((o) => ({
      id: `${o.uid}-${o.start.toISOString()}`,
      date: o.allDay ? dateFormat.format(o.start) : `${dateFormat.format(o.start)} · ${timeFormat.format(o.start)}`,
      title: o.summary,
      place: o.location,
      href: '',
      description: o.description,
    }));
}

const text = (value: unknown): string =>
  typeof value === 'string' ? value : ((value as { val?: string } | undefined)?.val ?? '');
