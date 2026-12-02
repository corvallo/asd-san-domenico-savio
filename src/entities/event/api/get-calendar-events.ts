import ical from 'node-ical';

import type { CalendarCategory, ClubEvent } from '../model/types';

/**
 * Public Google Calendar iCal feeds shown in "Calendario attività": one calendar per category.
 * URL: Google Calendar → Impostazioni calendario → "Indirizzo pubblico in formato iCal".
 */
const ics = (id: string) =>
  `https://calendar.google.com/calendar/ical/${id}%40group.calendar.google.com/public/basic.ics`;

export const CALENDAR_CATEGORIES: (CalendarCategory & { icsUrl: string })[] = [
  {
    id: 'avanzato-a-b',
    label: 'Avanzato A e B',
    color: '#F2C14E',
    icsUrl: ics('d8e75e3a66df27f68f95bd3d1d30171c85738ed40535aa00551ba697028d0ea1'),
  },
  {
    id: 'avanzato-c1',
    label: 'Avanzato C1',
    color: '#F59E0B',
    icsUrl: ics('22455caf77d77ed1bd366811a0078d74bdce70fc332a9a80b08c03d05b14ee0a'),
  },
  {
    id: 'avanzato-c2',
    label: 'Avanzato C2',
    color: '#F97316',
    icsUrl: ics('8dd479a757a5e7c39b0334f836d70dc66e84fd981d94b992d53f4bf98c5eb1bf'),
  },
  {
    id: 'primi-passi-a',
    label: 'Primi Passi A',
    color: '#4ADE80',
    icsUrl: ics('bef522ee2393b61fdb8809864533f01aa8cd87ff3d4065bdb1b0821b35819fdb'),
  },
  {
    id: 'primi-passi-b',
    label: 'Primi Passi B',
    color: '#2DD4BF',
    icsUrl: ics('aaa3c514a50f5a0c5c1e39478b5ccb67b671d18df21c32e27f274b51e21a63c3'),
  },
  {
    id: 'roll-art-1a',
    label: 'Roll Art 1A',
    color: '#60A5FA',
    icsUrl: ics('ccf0273802e21ee486c765dcc51e13402e266639bb741ef9233f9be87508d356'),
  },
  {
    id: 'roll-art-1b',
    label: 'Roll Art 1B',
    color: '#A78BFA',
    icsUrl: ics('f01c91245d381661c2231cc617b92b187d3bdb9c09431bf1d523dd9b6f260373'),
  },
  {
    id: 'roll-art-1c',
    label: 'Roll Art 1C',
    color: '#F472B6',
    icsUrl: ics('734f04310086c429ee6c21bc1aa3bff1c3d22a482729a6764937a8a25a785c54'),
  },
  {
    id: 'roll-art-2',
    label: 'Roll Art 2',
    color: '#F87171',
    icsUrl: ics('f31a3b522473e56447e7a8654a21788ee6cad30ba6e4f7e2ea7052455e7aee44'),
  },
];

const TIME_ZONE = 'Europe/Rome';
const dateFormat = new Intl.DateTimeFormat('it-IT', { day: 'numeric', month: 'short', timeZone: TIME_ZONE });
const timeFormat = new Intl.DateTimeFormat('it-IT', { hour: '2-digit', minute: '2-digit', timeZone: TIME_ZONE });

type Occurrence = {
  uid: string;
  category: string;
  start: Date;
  end?: Date;
  allDay: boolean;
  summary: string;
  location: string;
  description: string;
};

/**
 * Fetches upcoming events (recurrences expanded) from the public Google Calendar feeds at build time.
 * A failing feed is logged and skipped so a Google outage does not break the build.
 */
export async function getCalendarEvents({ days = 90, pastDays = 0 } = {}): Promise<ClubEvent[]> {
  const now = Date.now();
  const from = new Date(now - pastDays * DAY_MS);
  const to = new Date(now + days * DAY_MS);

  const feeds = await Promise.all(
    CALENDAR_CATEGORIES.map(async ({ id, icsUrl }) => {
      try {
        return { category: id, feed: await ical.async.fromURL(icsUrl) };
      } catch (error) {
        console.warn(`[calendar] cannot load ${icsUrl}:`, error);
        return { category: id, feed: {} };
      }
    }),
  );

  const occurrences: Occurrence[] = [];

  for (const { category, feed } of feeds) {
    for (const event of Object.values(feed)) {
      if (event?.type !== 'VEVENT') continue;

      const duration = event.end ? event.end.getTime() - event.start.getTime() : 0;
      const base = {
        uid: event.uid,
        category,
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
                  end: override.end,
                  summary: text(override.summary) || base.summary,
                  location: text(override.location) || base.location,
                }
              : { ...base, start, end: duration ? new Date(start.getTime() + duration) : undefined },
          );
        }
      } else {
        // Without an RRULE, Google may still export each instance as its own VEVENT sharing the UID
        // (RECURRENCE-ID); node-ical groups those under `recurrences`.
        // The base event usually repeats one of its recurrences: dedupe on start.
        const instances = new Map(
          [event, ...Object.values(event.recurrences ?? {})].map((i) => [i.start.getTime(), i]),
        );
        for (const instance of instances.values()) {
          if (instance.start < from || instance.start > to) continue;
          occurrences.push({
            ...base,
            start: instance.start,
            end: instance.end,
            summary: text(instance.summary) || base.summary,
            location: text(instance.location) || base.location,
          });
        }
      }
    }
  }

  return occurrences
    .sort((a, b) => a.start.getTime() - b.start.getTime())
    .map((o) => ({
      id: `${o.category}-${o.uid}-${o.start.toISOString()}`,
      category: o.category,
      start: o.allDay ? isoDate(o.start) : o.start.toISOString(),
      end: o.end && (o.allDay ? isoDate(o.end) : o.end.toISOString()),
      allDay: o.allDay,
      date: o.allDay ? dateFormat.format(o.start) : `${dateFormat.format(o.start)} · ${timeFormat.format(o.start)}`,
      title: o.summary,
      place: o.location,
      href: '',
      description: o.description,
    }));
}

const DAY_MS = 24 * 60 * 60 * 1000;

/** All-day dates are floating (no time zone): keep the calendar day, not the UTC instant. */
const isoDate = (date: Date): string =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

const text = (value: unknown): string =>
  typeof value === 'string' ? value : ((value as { val?: string } | undefined)?.val ?? '');
