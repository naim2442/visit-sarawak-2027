const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');
const navToggle = document.querySelector('.nav__toggle');
const navLinks = document.querySelector('.nav__links');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navToggle.classList.toggle('is-open');
    navLinks.classList.toggle('is-open', isOpen);
    navToggle.setAttribute('aria-expanded', isOpen);
    navToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });
}

document.querySelectorAll('.nav__links a').forEach((link) => {
  link.addEventListener('click', () => {
    if (!navToggle || !navLinks) {
      return;
    }

    navToggle.classList.remove('is-open');
    navLinks.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

if (form && status) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const name = form.elements.name.value.trim();
    status.textContent = `Thank you, ${name}. Your Sarawak story starts here - we will be in touch soon.`;
    form.reset();
  });
}

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.18 });

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

const destinations = {
  kuching: { index: '01 / 04', kicker: 'The city of cats', name: 'Kuching', description: 'Stroll a luminous riverfront, wander old streets where craft and coffee meet, then let Bako’s wild shoreline call you out of town.', perfect: 'Culture seekers', moment: 'Sunset on the waterfront', page: 'kuching.html' },
  sibu: { index: '02 / 04', kicker: 'Where the river gathers', name: 'Sibu', description: 'Follow the Rajang into a city of markets, temples and longhouse stories, where every table seems to offer a new flavour.', perfect: 'Slow explorers', moment: 'Breakfast at Sibu Central Market', page: 'sibu.html' },
  miri: { index: '03 / 04', kicker: 'The northern gateway', name: 'Miri', description: 'Base yourself between coast and canopy, with easy access to Niah’s ancient caves, beaches and the northern highlands.', perfect: 'Weekend wanderers', moment: 'A first glimpse of Niah Caves', page: 'miri.html' },
  mulu: { index: '04 / 04', kicker: 'A world beneath the canopy', name: 'Gunung Mulu', description: 'Step into a landscape shaped by water and time: vast chambers, limestone pinnacles and rainforest trails made for awe.', perfect: 'Big-dream adventurers', moment: 'The bat exodus at dusk', page: 'mulu.html' }
};

const placeFields = {
  index: document.querySelector('.explorer-card__index'), kicker: document.getElementById('place-kicker'), name: document.getElementById('place-name'), description: document.getElementById('place-description'), perfect: document.getElementById('place-perfect'), moment: document.getElementById('place-moment')
};
const placeRouteLink = document.getElementById('place-route-link');

document.querySelectorAll('.map-pin').forEach((pin) => {
  pin.addEventListener('click', () => {
    const destination = destinations[pin.dataset.place];
    if (!destination) {
      return;
    }

    document.querySelectorAll('.map-pin').forEach((item) => { item.classList.remove('is-active'); item.setAttribute('aria-pressed', 'false'); });
    pin.classList.add('is-active');
    pin.setAttribute('aria-pressed', 'true');
    Object.entries(placeFields).forEach(([field, element]) => {
      if (element) {
        element.textContent = destination[field];
      }
    });

    if (placeRouteLink) {
      placeRouteLink.href = destination.page;
    }

    if (pin.dataset.jump === 'true') {
      window.location.href = destination.page;
    }
  });
});

document.querySelectorAll('[data-map-link]').forEach((button) => {
  button.addEventListener('click', () => {
    const destination = destinations[button.dataset.place];
    if (!destination) {
      return;
    }

    window.location.href = destination.page;
  });
});
