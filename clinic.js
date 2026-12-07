// Replace the demo values here. Set demo to false after verifying the clinic data.
window.clinic = {
  demo: true,
  name: 'Флора Дент',
  city: '',
  address: '',
  directions: '',
  hours: [],
  phone: '',             // Example format: +7 000 000-00-00
  bookingUrl: '',        // HTTPS link to the clinic's booking system
  telegram: '',          // Public username, without @
  mapUrl: '',             // HTTPS link to the correct branch
  siteUrl: '',
  services: [
    { name: 'Лечение зубов', caption: 'Кариес, пломбы, восстановление зубов', detail: 'На приёме врач осмотрит зубы и объяснит, какие варианты восстановления подходят в вашем случае.', price: '' },
    { name: 'Профессиональная гигиена', caption: 'Налёт, зубной камень, уход за дёснами', detail: 'После осмотра врач подберёт подходящий способ профессиональной чистки и объяснит, как ухаживать за зубами дома.', price: '' },
    { name: 'Ортодонтия', caption: 'Прикус, брекеты, элайнеры', detail: 'Ортодонт оценит прикус и объяснит, какая диагностика нужна перед выбором способа коррекции.', price: '' },
    { name: 'Протезирование', caption: 'Коронки и восстановление зубного ряда', detail: 'Врач сравнит варианты восстановления, их сроки и стоимость после осмотра.', price: '' },
    { name: 'Имплантация', caption: 'Консультация по восстановлению утраченного зуба', detail: 'На консультации врач объяснит возможные этапы, необходимую диагностику и альтернативы.', price: '' },
    { name: 'Детский приём', caption: 'Знакомство с врачом, профилактика и лечение', detail: 'Перед визитом администратор уточнит возраст ребёнка и поможет выбрать удобный формат первого приёма.', price: '' }
  ],
  consultationPrice: '',
  priceListUrl: '',
  doctors: [
    { name: '', role: 'Стоматолог-терапевт', bio: 'Лечение и восстановление зубов', photo: '', demoPortrait: 'p1' },
    { name: '', role: 'Ортодонт', bio: 'Диагностика прикуса и его коррекция', photo: '', demoPortrait: 'p2' },
    { name: '', role: 'Стоматолог-гигиенист', bio: 'Профессиональная гигиена и профилактика', photo: '', demoPortrait: 'p3' }
  ],
  legalName: '',
  license: '',
  documents: []          // [{ label: 'Лицензия', url: 'https://…' }]
};
