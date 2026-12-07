document.title = 'Примеры лечения — ' + window.clinic.name;
for (const brand of document.querySelectorAll('[data-brand]')) {
  brand.textContent = window.clinic.name;
}
