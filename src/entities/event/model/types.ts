export interface ClubEvent {
  id: string;
  date: string;
  title: string;
  place: string;
  href: string;
  description: string;
  /** Calendar category id; set only for events read from Google Calendar. */
  category?: string;
  /** ISO start/end (date only when allDay); set only for events read from Google Calendar. */
  start?: string;
  end?: string;
  allDay?: boolean;
}

export interface CalendarCategory {
  id: string;
  label: string;
  color: string;
}
