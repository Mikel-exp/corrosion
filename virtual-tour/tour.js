const tour = document.querySelector('[data-tour]');
const stops = [...tour.querySelectorAll('.tour-stop')];
const stationLinks = [...tour.querySelectorAll('.tour-stations a')];

function showStop(focusHeading = false) {
  const selected = stops.find(stop => '#' + stop.id === location.hash) || stops[0];
  for (const stop of stops) {
    stop.hidden = stop !== selected;
  }
  for (const link of stationLinks) {
    if (link.hash === '#' + selected.id) {
      link.setAttribute('aria-current', 'step');
    } else {
      link.removeAttribute('aria-current');
    }
  }
  if (focusHeading) {
    selected.querySelector('h2').focus({ preventScroll: true });
    selected.scrollIntoView({ block: 'start' });
  }
}

for (const stop of stops) {
  const hotspot = stop.querySelector('.tour-hotspot');
  const detail = stop.querySelector('.tour-detail');
  hotspot.hidden = false;
  hotspot.addEventListener('click', () => {
    detail.open = !detail.open;
    if (detail.open) detail.querySelector('summary').focus();
  });
  detail.addEventListener('toggle', () => {
    hotspot.setAttribute('aria-expanded', String(detail.open));
  });
}

tour.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.defaultPrevented || event.button !== 0 ||
      event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  if (link.hash === location.hash) {
    event.preventDefault();
    showStop(true);
  }
});

window.addEventListener('hashchange', () => showStop(true));
showStop(stops.some(stop => '#' + stop.id === location.hash));
