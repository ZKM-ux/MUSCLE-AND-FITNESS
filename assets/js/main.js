/* Entry point: partials -> i18n -> page interactivity. Runs on every page. */

document.addEventListener('DOMContentLoaded', () => {
  injectPartials();
  BinaaI18n.bind();
  BinaaI18n.apply();

  initAccordions();
  initPillFilters();
  initHomeFinder();
  initBranchFilterFromQuery();
  initCitySync();
});

/* Generic FAQ / accordion */
function initAccordions(){
  document.querySelectorAll('.accordion-item .accordion-q').forEach(q=>{
    q.addEventListener('click', () => {
      q.closest('.accordion-item').classList.toggle('open');
    });
  });
}

/* Generic pill-group filters: data-filter-target points to a container,
   pills carry data-filter="value" and cards carry data-city / data-category etc. */
function initPillFilters(){
  document.querySelectorAll('[data-pill-group]').forEach(group=>{
    const attr = group.getAttribute('data-pill-group');
    const targetSelector = group.getAttribute('data-filter-target');
    const cards = targetSelector ? document.querySelectorAll(targetSelector) : [];

    group.querySelectorAll('.pill').forEach(pill=>{
      pill.addEventListener('click', () => {
        group.querySelectorAll('.pill').forEach(p=>p.classList.remove('active'));
        pill.classList.add('active');
        const value = pill.getAttribute('data-filter');

        cards.forEach(card=>{
          const cardValue = card.getAttribute(attr);
          card.style.display = (value === 'all' || cardValue === value) ? '' : 'none';
        });
      });
    });
  });
}

/* Home page "find your branch" widget -> redirects to branches.html?city=... */
function initHomeFinder(){
  const form = document.getElementById('homeFinderForm');
  if(!form) return;
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const city = document.getElementById('finderCity').value;
    window.location.href = city && city !== 'all'
      ? `branches.html?city=${encodeURIComponent(city)}`
      : 'branches.html';
  });
}

/* Region -> city select sync (home finder + contact page) */
function initCitySync(){
  const citySelects = document.querySelectorAll('[data-city-select]');
  citySelects.forEach(sel=>{
    // all three branches are in Jazan region; kept generic for future regions
  });
}

/* On branches.html, read ?city= from the URL and pre-activate the matching pill */
function initBranchFilterFromQuery(){
  const group = document.querySelector('[data-pill-group="data-city"]');
  if(!group) return;
  const params = new URLSearchParams(window.location.search);
  const city = params.get('city');
  if(!city) return;
  const pill = group.querySelector(`.pill[data-filter="${city}"]`);
  if(pill) pill.click();
}
