export function downloadWeddingIcs(): void {
  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Royal Grace//Zayn and Nora Wedding//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:zayn-nora-wedding-20270131@royalgrace.invite',
    'DTSTAMP:20261212T100000Z',
    'DTSTART:20270131T103000',
    'DTEND:20270131T163000',
    'SUMMARY:Wedding Ceremony of Zayn & Nora',
    'DESCRIPTION:We are honored to welcome you to the Wedding ceremony of Zayn & Nora. Guest arrival begins at 10:00 AM, ceremony at 10:30 AM.',
    'LOCATION:Grand Palace Hall, City centre, London',
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'BEGIN:VEVENT',
    'UID:zayn-nora-reception-20270202@royalgrace.invite',
    'DTSTAMP:20261212T100000Z',
    'DTSTART:20270202T193000',
    'DTEND:20270202T233000',
    'SUMMARY:Wedding Reception of Zayn & Nora',
    'DESCRIPTION:Evening reception celebrating Zayn & Nora.',
    'LOCATION:Grand Palace Hall, City centre, London',
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Zayn-and-Nora-Save-the-Date.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function getGoogleCalendarUrl(): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: 'Wedding Ceremony of Zayn & Nora',
    dates: '20270131T103000/20270131T163000',
    details:
      'We are honored to welcome you to the Wedding ceremony of Zayn & Nora. Guest arrival at 10:00 AM.',
    location: 'Grand Palace Hall, City centre, London',
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
