// Shared helpers for the HPE AI Developer Day event detail layout.
// Each content/event/*.md body for this category follows a consistent
// authoring convention established when the content was migrated from
// Bizzabo: a "Speakers" bullet list ("- **Name** — Title") followed by an
// "Agenda" GFM table (Time | Session | Speakers). These helpers extract
// that structured data directly from the raw markdown body so editors can
// keep authoring in plain markdown via the CMS instead of nested list/table
// widgets, while the detail page renders it to match the Figma design.

// Finds the first "- **Name** — Title" bullet list in the body (the
// Speakers / Conferencistas / Palestrantes list, regardless of language)
// and returns it as an array of { name, title }.
export function parseSpeakers(markdown) {
  if (!markdown) return [];
  const lines = markdown.split('\n');
  const speakers = [];
  let started = false;

  // eslint-disable-next-line no-restricted-syntax
  for (const line of lines) {
    const match = line.match(/^-\s+\*\*(.+?)\*\*\s*[—–-]\s*(.+)$/);
    if (match) {
      started = true;
      speakers.push({ name: match[1].trim(), title: match[2].trim() });
    } else if (started && line.trim() !== '') {
      // Stop at the first list's end so a later bullet list (e.g. "What
      // You'll Gain") in the same body isn't mistaken for more speakers.
      break;
    }
  }

  return speakers;
}

// Finds the first GFM pipe table in the body (the Agenda table) and
// returns its rows as { time, session, detail }. Extra columns beyond
// time/session (e.g. a separate location column) are joined into detail
// so no authored information is dropped, regardless of the table's exact
// column count across languages.
export function parseAgenda(markdown) {
  if (!markdown) return [];
  const lines = markdown.split('\n');
  const tableLines = [];
  let inTable = false;

  lines.forEach((line) => {
    const trimmed = line.trim();
    if (trimmed.startsWith('|')) {
      inTable = true;
      tableLines.push(trimmed);
    } else if (inTable) {
      inTable = false;
    }
  });

  if (tableLines.length < 2) return [];

  const PIPE_PLACEHOLDER = '\u0001';
  const toCells = (line) =>
    line
      // Protect escaped pipes (used to stack multiple names in one agenda
      // cell) before splitting on real column separators.
      .split('\\|')
      .join(PIPE_PLACEHOLDER)
      .split('|')
      .slice(1, -1)
      .map((cell) =>
        cell
          .trim()
          .split(PIPE_PLACEHOLDER)
          .map((part) => part.trim())
          .join(', '),
      );

  return tableLines
    .slice(1)
    .filter((line) => !/^\|[\s:|-]+\|$/.test(line))
    .map(toCells)
    .map(([time, session, ...rest]) => ({
      time: time || '',
      session: session || '',
      detail: rest.filter(Boolean).join(' \u00b7 '),
    }));
}

function makeFormatter(options, timeZone) {
  return new Intl.DateTimeFormat('en-US', {
    ...options,
    ...(timeZone ? { timeZone } : {}),
  });
}

// "Thursday, July 16, 2026" plus, when a timezone is known, " \u2022
// Starts at 9:00am" in that event's own local time (dateStart is stored as
// the correct UTC instant, so without the venue's IANA timezone the
// displayed clock time would silently shift to the reader's browser zone).
export function formatHeroDate(dateStart, timezone) {
  if (!dateStart) return null;
  const date = new Date(dateStart);
  const weekday = makeFormatter(
    { weekday: 'long', month: 'long', day: 'numeric' },
    timezone,
  ).format(date);
  const year = makeFormatter({ year: 'numeric' }, timezone).format(date);
  const datePart = `${weekday}, ${year}`;
  if (!timezone) return datePart;
  const timePart = makeFormatter(
    { hour: 'numeric', minute: '2-digit' },
    timezone,
  )
    .format(date)
    .replace(' ', '')
    .toLowerCase();
  return `${datePart} \u2022 Starts at ${timePart}`;
}

// "Thursday, July 16" (no year), used as the Agenda section's subtitle.
export function formatAgendaDate(dateStart, timezone) {
  if (!dateStart) return null;
  return makeFormatter(
    { weekday: 'long', month: 'long', day: 'numeric' },
    timezone,
  ).format(new Date(dateStart));
}

// The short city name shown in the "<City> event" section heading, e.g.
// "Manila, Philippines" -> "Manila", "Mexico City" -> "Mexico City".
export function shortCityName(cityLabel) {
  if (!cityLabel) return '';
  return cityLabel.split(',')[0].trim();
}
