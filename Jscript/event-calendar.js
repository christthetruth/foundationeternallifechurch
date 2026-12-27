(function (root) {
  const start = Date.UTC(2026, 11, 28);
  const dayMs = 86400000;
  const lagosDate = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Africa/Lagos', year: 'numeric', month: '2-digit', day: '2-digit'
  });
  function getCalendarState(now = new Date()) {
    const parts = Object.fromEntries(lagosDate.formatToParts(now).map(p => [p.type, p.value]));
    const today = Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day));
    const index = Math.floor((today - start) / dayMs);
    // Lagos uses UTC+1 throughout the event.
    const nextMidnight = today + dayMs - 3600000;
    const startInstant = start - 3600000;
    return {
      day: Math.max(1, Math.min(42, index + 1)),
      phase: index < 0 ? 'upcoming' : index > 41 ? 'finished' : 'active',
      remainingMs: Math.max(0, (index < 0 ? startInstant : nextMidnight) - now.getTime())
    };
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { getCalendarState };
  else root.EventCalendar = { getCalendarState };
})(globalThis);
