export function downloadWeddingIcs(): void {
  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Mayuresh and Anuja//Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:mayuresh-anuja-mehendi-20261216@wedding.invite',
    'DTSTAMP:20261212T100000Z',
    'DTSTART;VALUE=DATE:20261216',
    'DTEND;VALUE=DATE:20261217',
    "SUMMARY:Anuja's Mehendi Ceremony",
    'DESCRIPTION:We cordially invite you to the Mehendi Ceremony of Anuja.',
    'LOCATION:Ashirwad, Plot No. 77, Anupam Society, Friends Colony, Katol Road, Nagpur - 440013',
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'BEGIN:VEVENT',
    'UID:mayuresh-anuja-haldi-20261217@wedding.invite',
    'DTSTAMP:20261212T100000Z',
    'DTSTART:20261217T063000Z',
    'DTEND:20261217T103000Z',
    'SUMMARY:Haldi Ceremony - Mayuresh & Anuja',
    'DESCRIPTION:Be our guest at the Haldi Ceremony of Mayuresh & Anuja at 12:00 PM.',
    'LOCATION:Ashirwad, Plot No. 77, Anupam Society, Friends Colony, Katol Road, Nagpur - 440013',
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'BEGIN:VEVENT',
    'UID:mayuresh-anuja-wedding-20261218@wedding.invite',
    'DTSTAMP:20261212T100000Z',
    'DTSTART:20261218T133000Z',
    'DTEND:20261218T180000Z',
    'SUMMARY:Wedding Ceremony of Mayuresh & Anuja',
    'DESCRIPTION:Mayuresh & Anuja seek your blessings as they unite in sacred marriage and celebrate this auspicious occasion at 7:00 PM IST.',
    'LOCATION:Royal Celebration, Naka No. 2, Near Shagun Lawn, Kamptee Road, Nagpur - 440026',
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Mayuresh-and-Anuja-Wedding.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function getGoogleCalendarUrl(): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: 'Wedding Ceremony of Mayuresh & Anuja',
    dates: '20261218T133000Z/20261218T180000Z',
    details:
      'Mayuresh & Anuja seek your blessings as they unite in sacred marriage at 7:00 PM.',
    location:
      'Royal Celebration, Naka No. 2, Near Shagun Lawn, Kamptee Road, Nagpur - 440026',
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
