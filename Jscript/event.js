(() => {
  const days = window.PRAYER_DAYS;
  const el = id => document.getElementById(id);
  const translations = {
    en: {
      label: 'Prayer event · 2026 / 2027', title: '42 Days Fasting and Prayer Revival',
      dates: '28 December 2026 – 7 February 2027', day: 'Day', prayerDay: 'Prayer day',
      upcoming: 'Starts 28 December', active: 'Prayer programme is live', finished: 'Programme completed',
      startsIn: 'Starts in', nextIn: 'Next day in', endsIn: 'Programme ends in',
      today: 'Go to today', previous: 'Previous day', next: 'Next day', language: 'Language',
      programme: 'Daily prayer programme', hours: 'h', minutes: 'm', seconds: 's', days: 'd'
    },
    yo: {
      label: 'Ètò àdúrà · 2026 / 2027', title: 'Ọjọ́ 42 ti Ààwẹ̀ àti Àdúrà',
      dates: '28/12/2026 – 07/02/2027', day: 'Ọjọ́', prayerDay: 'Ọjọ́ àdúrà',
      upcoming: 'Ètò kò tíì bẹ̀rẹ̀', active: 'Ètò àdúrà ń lọ lọ́wọ́', finished: 'Ètò ti parí',
      startsIn: 'Àkókò tó kù kí ó bẹ̀rẹ̀', nextIn: 'Àkókò tó kù sí ọjọ́ kejì', endsIn: 'Àkókò tó kù kí ó parí',
      today: 'Lọ sí òní', previous: 'Ọjọ́ tó kọjá', next: 'Ọjọ́ tó kàn', language: 'Èdè',
      programme: 'Ètò àdúrà ojoojúmọ́', hours: 'w', minutes: 'i', seconds: 'a', days: 'ọ'
    }
  };
  let language = 'en';
  function dayFromAddress() {
    const value = new URL(location.href).searchParams.get('day');
    if (!value || !/^\d{1,2}$/.test(value)) return null;
    const day = Number(value);
    return day >= 1 && day <= 42 ? day : null;
  }
  let selectedDay = dayFromAddress();
  let lastState = '';
  try { if (localStorage.getItem('prayer-language') === 'yo') language = 'yo'; } catch {}
  const dateText = iso => new Intl.DateTimeFormat(language === 'yo' ? 'yo-NG' : 'en-GB', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'
  }).format(new Date(iso + 'T12:00:00Z'));

  function render() {
    const t = translations[language];
    const state = EventCalendar.getCalendarState();
    const day = days[(selectedDay ?? state.day) - 1];
    document.documentElement.lang = language;
    document.title = t.title + ' | CTFEC';
    el('event-label').textContent = t.label;
    el('event-title').textContent = t.title;
    el('event-dates').textContent = t.dates;
    el('day-label').textContent = t.prayerDay;
    document.querySelector('.language-control').setAttribute('aria-label', t.language);
    document.querySelectorAll('[data-lang]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.lang === language));
    });
    const select = el('day-select');
    select.replaceChildren(...days.map(d => {
      const option = document.createElement('option');
      option.value = d.day;
      option.textContent = t.day + ' ' + d.day + ' · ' + dateText(d.date);
      return option;
    }));
    select.value = day.day;
    el('day-number').textContent = t.day + ' ' + day.day + ' / 42';
    const sections = day[language];
    const opening = sections.findIndex(section => /OPENING PRAYERS|ÀDÚRÀ ÌBERE/i.test(section.title));
    el('day-title').textContent = (sections[opening + 1] || sections[sections.length - 1]).title || t.programme;
    el('day-date').textContent = dateText(day.date);
    const container = el('prayer-sections');
    container.replaceChildren();
    sections.forEach(section => {
      const block = document.createElement('section');
      block.className = 'prayer-block';
      const heading = document.createElement('h3');
      heading.textContent = section.title;
      block.append(heading);
      const list = document.createElement('ol');
      section.items.forEach(item => {
        const li = document.createElement('li');
        li.value = item.number;
        li.textContent = item.text;
        list.append(li);
      });
      block.append(list);
      container.append(block);
    });
    el('today-button').textContent = t.today;
    el('previous-day').textContent = t.previous;
    el('next-day').textContent = t.next;
    el('previous-day').disabled = day.day === 1;
    el('next-day').disabled = day.day === 42;
    lastState = state.phase + ':' + state.day;
    updateClock();
  }

  function updateClock() {
    const state = EventCalendar.getCalendarState();
    if (lastState !== state.phase + ':' + state.day) {
      render();
      return;
    }
    const t = translations[language];
    el('status-label').textContent = t[state.phase];
    if (state.phase === 'finished') {
      el('countdown').textContent = '';
      return;
    }
    const seconds = Math.ceil(state.remainingMs / 1000);
    const d = Math.floor(seconds / 86400);
    const h = Math.floor(seconds % 86400 / 3600);
    const m = Math.floor(seconds % 3600 / 60);
    const s = seconds % 60;
    const label = state.phase === 'upcoming' ? t.startsIn : state.day === 42 ? t.endsIn : t.nextIn;
    el('countdown').textContent = label + ' · ' + (d ? d + t.days + ' ' : '') +
      h + t.hours + ' ' + m + t.minutes + ' ' + s + t.seconds;
  }
  function writeDayAddress(day) {
    const url = new URL(location.href);
    if (day === null) url.searchParams.delete('day');
    else url.searchParams.set('day', String(day));
    if (url.href !== location.href) history.pushState(null, '', url);
  }
  function returnToTop() {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }
  function choose(day) {
    selectedDay = Math.max(1, Math.min(42, day));
    writeDayAddress(selectedDay);
    render();
    returnToTop();
  }
  document.querySelectorAll('[data-lang]').forEach(button => button.addEventListener('click', () => {
    language = button.dataset.lang;
    try { localStorage.setItem('prayer-language', language); } catch {}
    render();
  }));
  el('day-select').addEventListener('change', event => choose(Number(event.target.value)));
  el('today-button').addEventListener('click', () => {
    selectedDay = null;
    writeDayAddress(null);
    render();
    returnToTop();
  });
  el('previous-day').addEventListener('click', () => choose(Number(el('day-select').value) - 1));
  el('next-day').addEventListener('click', () => choose(Number(el('day-select').value) + 1));
  document.addEventListener('visibilitychange', () => { if (!document.hidden) updateClock(); });
  window.addEventListener('popstate', () => {
    selectedDay = dayFromAddress();
    render();
    returnToTop();
  });
  render();
  setInterval(updateClock, 1000);
})();
