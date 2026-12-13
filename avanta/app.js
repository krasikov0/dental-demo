const clinic = {
  services: [], doctors: [], hours: [], documents: [], phone: '', telegram: '', directions: '',
  ...window.clinic
};
const byId = id => document.getElementById(id);
function element(tag, text = '', className = '') {
  const node = document.createElement(tag);
  node.textContent = text;
  node.className = className;
  return node;
}
function https(value) {
  try {
    const url = new URL(value, document.baseURI);
    return value && url.protocol === 'https:' ? url.href : '';
  } catch {
    return '';
  }
}
function link(text, href, className = '') {
  const node = element('a', text, className);
  node.href = href;
  return node;
}
function showLink(id, url) {
  if (!url) return;
  byId(id).href = url;
  byId(id).hidden = false;
}

function setSectionVisibility(id, visible) {
  byId(id).hidden = !visible;
  for (const anchor of document.querySelectorAll('a[href="#' + id + '"]')) anchor.hidden = !visible;
}

document.title = clinic.name + ' — стоматология' + (clinic.city ? ' · ' + clinic.city : '');
for (const node of document.querySelectorAll('[data-brand]')) node.textContent = clinic.name;
if (clinic.city) byId('hero-location').textContent += ' · ' + clinic.city;
byId('hero-description').textContent = clinic.heroDescription || 'Консультации, лечение и восстановление зубов.';
if (clinic.heroTitle?.length) {
  const headline = byId('headline');
  headline.classList.add('clinic-headline');
  headline.replaceChildren(...clinic.heroTitle.map((line, index) => {
    const row = element('span', index === clinic.heroTitle.length - 1 ? '' : line);
    if (!row.textContent) row.append(element('em', line));
    return row;
  }));
}
setSectionVisibility('cases', Boolean(clinic.demo));
byId('demo-child-faq').hidden = !clinic.demo;
if (!clinic.demo && !clinic.priceListUrl && !clinic.services.some(service => service.price)) {
  for (const node of document.querySelectorAll('a[href="#care"], #care .section-kicker')) {
    node.textContent = 'Услуги';
  }
}

for (const service of clinic.services) {
  const card = element('details');
  const summary = element('summary', service.name);
  const caption = [service.caption, service.price].filter(Boolean).join(' · ');
  if (caption) summary.append(element('small', caption));
  const action = link('Записаться по этой услуге', '#contacts', 'text-link');
  if (clinic.demo) action.addEventListener('click', () => {
    byId('demo-service').value = service.name;
    byId('demo-booking').open = true;
    byId('demo-result').textContent = '';
  });
  card.append(summary);
  if (service.detail) card.append(element('p', service.detail));
  card.append(action);
  byId('service-list').append(card);
}
setSectionVisibility('care', clinic.services.length > 0);
const fullPrice = https(clinic.priceListUrl);
showLink('price-list', fullPrice);
if (clinic.consultationPrice) byId('consult-text').textContent = 'Первичная консультация — ' + clinic.consultationPrice + '. Администратор поможет выбрать специалиста.';

const doctors = clinic.doctors.filter(doctor => clinic.demo || doctor.name);
setSectionVisibility('team', doctors.length > 0);
if (clinic.teamNote) {
  byId('team-note').textContent = clinic.teamNote;
  byId('team-note').hidden = false;
}
for (const doctor of doctors) {
  const card = element('article');
  if (doctor.photo && https(doctor.photo)) {
    const portrait = element('img', '', 'portrait real');
    portrait.src = https(doctor.photo);
    portrait.alt = doctor.name;
    portrait.loading = 'lazy';
    card.append(portrait);
  } else if (clinic.demo && doctor.demoPortrait) {
    const portrait = element('div', '', 'portrait ' + doctor.demoPortrait);
    portrait.setAttribute('aria-hidden', 'true');
    card.append(portrait);
  }
  card.append(element('h3', doctor.name || doctor.role), element('p', [doctor.name && doctor.role, doctor.bio].filter(Boolean).join(' · ')));
  byId('doctors').append(card);
}

const address = [clinic.city, clinic.address].filter(Boolean).join(', ');
if (address) {
  byId('address').textContent = address;
  byId('footer-address').textContent = address;
  byId('footer-address').hidden = false;
}
byId('directions').textContent = clinic.directions;
for (const line of clinic.hours) byId('hours').append(element('li', line));
if (clinic.hours.length) {
  byId('footer-hours').textContent = clinic.hours.join('\n');
  byId('footer-hours').hidden = false;
}
showLink('map', https(clinic.mapUrl) || (!clinic.demo && clinic.address ? 'https://yandex.ru/maps/?text=' + encodeURIComponent(address) : ''));
const booking = clinic.demo ? '' : https(clinic.bookingUrl);
const number = clinic.phone.replace(/[^+\d]/g, '');
const phone = !clinic.demo && /^\+?\d{7,15}$/.test(number) ? 'tel:' + number : '';
if (clinic.phone) {
  const footerPhone = byId('footer-phone');
  footerPhone.hidden = false;
  footerPhone.append(phone ? link(clinic.phone, phone) : element('span', clinic.phone));
}
if (clinic.demo) {
  byId('contact-number').textContent = clinic.phone;
  byId('contact-number').hidden = !clinic.phone;
  byId('demo-contact-note').hidden = false;
  byId('demo-booking').hidden = false;
  byId('booking-note').textContent = 'Выберите услугу и удобное время.';
  for (const service of clinic.services) byId('demo-service').append(element('option', service.name));
  const form = byId('demo-form');
  form.addEventListener('change', () => { byId('demo-result').textContent = ''; });
  form.addEventListener('submit', event => {
    event.preventDefault();
    byId('demo-result').textContent = 'Вы выбрали: ' + byId('demo-service').value + ', ' +
      byId('demo-time').value + '. Это пробная запись.';
  });
}
const telegram = !clinic.demo && /^[a-z][a-z0-9_]{3,31}$/i.test(clinic.telegram) ? 'https://t.me/' + clinic.telegram : '';
const actions = [
  ['Выбрать время онлайн', booking],
  [clinic.phone ? 'Позвонить · ' + clinic.phone : '', phone],
  ['Написать в Telegram', telegram]
].filter(([, url]) => url);
actions.forEach(([label, url], index) => byId('contact-actions').append(link(label, url, index === 0 ? 'pill' : 'text-link')));
if (actions.length) byId('booking-note').textContent = 'Выберите удобный способ связаться с администратором.';
else if (!clinic.demo) byId('booking-note').textContent = 'Способы записи уточняются.';
if (!clinic.demo) {
  const legal = byId('legal');
  const documents = byId('documents');
  legal.textContent = [clinic.legalName, clinic.legalDetails, clinic.license].filter(Boolean).join('\n');
  for (const doc of clinic.documents) {
    const url = https(doc.url);
    if (url) documents.append(link(doc.label, url));
  }
  byId('footer-docs').hidden = !legal.textContent && !documents.childElementCount;
}

if (!clinic.demo && clinic.address && https(clinic.siteUrl)) {
  const schema = document.createElement('script');
  schema.type = 'application/ld+json';
  schema.textContent = JSON.stringify({
    '@context': 'https://schema.org', '@type': 'Dentist', name: clinic.name,
    url: https(clinic.siteUrl), telephone: phone ? clinic.phone : undefined,
    address: {'@type': 'PostalAddress', streetAddress: clinic.address, addressLocality: clinic.city},
    hasMap: https(clinic.mapUrl) || undefined
  });
  document.head.append(schema);
}

const motion = matchMedia('(prefers-reduced-motion: reduce)');
if (!motion.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.classList.add('animated');
      observer.unobserve(entry.target);
    }
  }, {threshold: .12});
  for (const node of document.querySelectorAll('.reveal,.visit-list article,.team-grid article')) observer.observe(node);
}

// Shift only the tooth region, blending the edges back into the stationary scene.
async function animateTooth() {
  const image = byId('landscape');
  const canvas = byId('tooth-motion');
  const context = canvas.getContext('2d');
  const region = document.createElement('canvas');
  const patch = region.getContext('2d');
  if (!context || !patch || motion.matches) return;
  try { await image.decode(); } catch { return; }
  canvas.width = 768;
  canvas.height = 512;
  region.width = 265;
  region.height = 325;
  const left = 427, top = 104;
  const mask = patch.createRadialGradient(135, 160, 45, 135, 160, 130);
  mask.addColorStop(0, '#000');
  mask.addColorStop(.7, '#000');
  mask.addColorStop(1, 'transparent');
  const started = performance.now();
  function frame(now) {
    const progress = (now - started) / 4300;
    if (progress >= 1 || motion.matches || document.hidden) { canvas.hidden = true; return; }
    const lift = -6 * Math.sin(Math.PI * progress) ** 2;
    const glint = Math.sin(Math.PI * progress) ** 3;
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    patch.globalCompositeOperation = 'source-over';
    patch.clearRect(0, 0, region.width, region.height);
    patch.drawImage(image, -left, -top + lift, canvas.width, canvas.height);
    const light = patch.createRadialGradient(142, 113, 1, 142, 113, 70);
    light.addColorStop(0, 'rgba(255,244,218,' + .17 * glint + ')');
    light.addColorStop(1, 'transparent');
    patch.fillStyle = light;
    patch.fillRect(0, 0, region.width, region.height);
    patch.globalCompositeOperation = 'destination-in';
    patch.fillStyle = mask;
    patch.fillRect(0, 0, region.width, region.height);
    context.drawImage(region, left, top);
    canvas.hidden = false;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
animateTooth();
