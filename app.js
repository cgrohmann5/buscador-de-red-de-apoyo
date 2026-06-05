const categories = [
  { id: 'refugio', label: 'Refugio', short: 'Dormir seguro', icon: '🏠', color: '#1763d1', bg: '#eaf2ff' },
  { id: 'alimentacion', label: 'Alimentación', short: 'Comida y bebida', icon: '🍽️', color: '#18a064', bg: '#e9f9f0' },
  { id: 'salud', label: 'Salud', short: 'Atención médica', icon: '❤️', color: '#e94b5f', bg: '#fff0f2' },
  { id: 'higiene', label: 'Higiene', short: 'Duchas y baños', icon: '🚿', color: '#397ce8', bg: '#eaf5ff' },
  { id: 'ropa', label: 'Ropa', short: 'Ropa y abrigo', icon: '🧥', color: '#d65091', bg: '#fff0f8' },
  { id: 'apoyo-social', label: 'Apoyo social', short: 'Orientación y apoyo', icon: '👥', color: '#6757e7', bg: '#f0eeff' },
  { id: 'trabajo', label: 'Trabajo', short: 'Empleo y capacitación', icon: '💼', color: '#2f3d55', bg: '#eef1f5' },
  { id: 'otros', label: 'Otros', short: 'Otra ayuda', icon: '➕', color: '#6b7488', bg: '#f2f4f8' }
];

const cities = ['Valparaíso', 'Viña del Mar', 'Santiago', 'Concepción', 'La Serena', 'San Antonio'];

// Datos de demostración. Reemplazar por datos oficiales de cada municipio, SEREMI u organización ejecutora antes de publicar.
const services = [
  {
    id: 1,
    city: 'Valparaíso',
    category: 'refugio',
    name: 'Programa Noche Digna - Orientación Valparaíso',
    address: 'Dirección asignada según disponibilidad local',
    distance: '0,8 km',
    hours: 'Atención según temporada y cupos',
    phone: '800 104 777 opción 0',
    description: 'Orienta sobre albergues, cupos de invierno, rutas sociales y alternativas de protección para personas en situación de calle.',
    x: '59%', y: '36%',
    verified: 'Programa oficial de referencia'
  },
  {
    id: 2,
    city: 'Valparaíso',
    category: 'alimentacion',
    name: 'Comedor Solidario Comunitario',
    address: 'Sector centro de Valparaíso, dirección referencial',
    distance: '1,1 km',
    hours: 'Lun a dom 12:00 - 14:00',
    phone: '+56 32 000 0000',
    description: 'Entrega de alimentación y orientación básica. Confirmar horario antes de asistir.',
    x: '39%', y: '30%'
  },
  {
    id: 3,
    city: 'Valparaíso',
    category: 'salud',
    name: 'Red de Atención Primaria de Salud',
    address: 'CESFAM o SAPU más cercano según ubicación',
    distance: '1,4 km',
    hours: 'Lun a vie 08:00 - 17:00',
    phone: 'Salud Responde 600 360 7777',
    description: 'Orientación para atención médica primaria, curaciones, controles y derivaciones.',
    x: '78%', y: '48%'
  },
  {
    id: 4,
    city: 'Valparaíso',
    category: 'apoyo-social',
    name: 'Oficina Social Municipal / DIDECO',
    address: 'Municipalidad u oficina territorial correspondiente',
    distance: '1,7 km',
    hours: 'Lun a vie 09:00 - 14:00',
    phone: '+56 32 000 0000',
    description: 'Orientación social, evaluación de caso, derivaciones y apoyo para trámites sociales.',
    x: '64%', y: '70%'
  },
  {
    id: 5,
    city: 'Valparaíso',
    category: 'higiene',
    name: 'Punto de Higiene Comunitario',
    address: 'Sector plan de Valparaíso, dirección referencial',
    distance: '1,9 km',
    hours: 'Mar y jue 10:00 - 13:00',
    phone: '+56 32 000 0000',
    description: 'Duchas, kit de aseo y orientación hacia redes de apoyo social.',
    x: '45%', y: '59%'
  },
  {
    id: 6,
    city: 'Valparaíso',
    category: 'ropa',
    name: 'Ropero Solidario',
    address: 'Sector Placilla / Valparaíso, dirección referencial',
    distance: '2,3 km',
    hours: 'Mié 10:00 - 13:00',
    phone: '+56 32 000 0000',
    description: 'Entrega de abrigo, ropa limpia y derivación a otros apoyos comunitarios.',
    x: '30%', y: '72%'
  },
  {
    id: 7,
    city: 'Valparaíso',
    category: 'trabajo',
    name: 'OMIL - Orientación laboral',
    address: 'Oficina Municipal de Intermediación Laboral correspondiente',
    distance: '2,6 km',
    hours: 'Lun a vie 09:00 - 14:00',
    phone: '+56 32 000 0000',
    description: 'Apoyo para inscripción laboral, capacitación, búsqueda de empleo y orientación sociolaboral.',
    x: '72%', y: '24%'
  },
  {
    id: 8,
    city: 'Valparaíso',
    category: 'otros',
    name: 'Orientación Registro Social de Hogares',
    address: 'Municipio u oficina ChileAtiende más cercana',
    distance: '2,8 km',
    hours: 'Lun a vie 09:00 - 14:00',
    phone: '101 ChileAtiende',
    description: 'Apoyo para orientación en trámites, Registro Social de Hogares y beneficios sociales.',
    x: '53%', y: '82%'
  },
  {
    id: 9,
    city: 'Viña del Mar',
    category: 'refugio',
    name: 'Red de Albergue y Ruta Social Viña del Mar',
    address: 'Dirección asignada según cupos y coordinación local',
    distance: '0,9 km',
    hours: 'Atención según temporada y cupos',
    phone: '800 104 777 opción 0',
    description: 'Alternativas de protección, abrigo y pernoctación coordinadas con la red local.',
    x: '58%', y: '38%'
  },
  {
    id: 10,
    city: 'Viña del Mar',
    category: 'alimentacion',
    name: 'Comedor Comunitario Viña',
    address: 'Sector centro de Viña del Mar, dirección referencial',
    distance: '1,2 km',
    hours: 'Lun a sáb 12:00 - 14:00',
    phone: '+56 32 000 0000',
    description: 'Entrega de alimentación y orientación comunitaria.',
    x: '41%', y: '48%'
  },
  {
    id: 11,
    city: 'Viña del Mar',
    category: 'salud',
    name: 'Red CESFAM Viña del Mar',
    address: 'Centro de salud más cercano según sector',
    distance: '1,5 km',
    hours: 'Lun a vie 08:00 - 17:00',
    phone: 'Salud Responde 600 360 7777',
    description: 'Atención primaria, vacunación, controles y derivaciones.',
    x: '70%', y: '59%'
  },
  {
    id: 12,
    city: 'Viña del Mar',
    category: 'apoyo-social',
    name: 'DIDECO Viña del Mar',
    address: 'Oficina municipal de atención social',
    distance: '1,8 km',
    hours: 'Lun a vie 09:00 - 14:00',
    phone: '+56 32 000 0000',
    description: 'Evaluación social, orientación de beneficios y derivación institucional.',
    x: '33%', y: '61%'
  },
  {
    id: 13,
    city: 'Santiago',
    category: 'refugio',
    name: 'Plan Protege Calle - Santiago',
    address: 'Derivación según comuna y disponibilidad',
    distance: '0,7 km',
    hours: 'Atención según temporada y condiciones climáticas',
    phone: '800 104 777 opción 0',
    description: 'Red de protección, rutas sociales, albergues y cupos de invierno para personas en situación de calle.',
    x: '57%', y: '42%'
  },
  {
    id: 14,
    city: 'Santiago',
    category: 'alimentacion',
    name: 'Comedor Fraterno Santiago Centro',
    address: 'Santiago centro, dirección referencial',
    distance: '0,9 km',
    hours: 'Lun a vie 12:00 - 14:00',
    phone: '+56 2 0000 0000',
    description: 'Entrega de alimentación y orientación básica.',
    x: '46%', y: '31%'
  },
  {
    id: 15,
    city: 'Santiago',
    category: 'higiene',
    name: 'Duchas y Lavandería Social',
    address: 'Sector Estación Central, dirección referencial',
    distance: '1,6 km',
    hours: 'Mar y jue 10:00 - 15:00',
    phone: '+56 2 0000 0000',
    description: 'Servicio de higiene, cambio de ropa y derivación social.',
    x: '66%', y: '64%'
  },
  {
    id: 16,
    city: 'Santiago',
    category: 'trabajo',
    name: 'Apoyo Sociolaboral y OMIL',
    address: 'Oficina municipal según comuna',
    distance: '2,0 km',
    hours: 'Lun a vie 09:00 - 14:00',
    phone: '+56 2 0000 0000',
    description: 'Orientación para inscripción laboral, capacitación y empleabilidad.',
    x: '31%', y: '55%'
  },
  {
    id: 17,
    city: 'Concepción',
    category: 'refugio',
    name: 'Red de Protección Calle Concepción',
    address: 'Dirección coordinada por red local',
    distance: '1,0 km',
    hours: 'Atención según cupos',
    phone: '800 104 777 opción 0',
    description: 'Orientación a albergues, rutas sociales y apoyo territorial.',
    x: '62%', y: '39%'
  },
  {
    id: 18,
    city: 'Concepción',
    category: 'salud',
    name: 'Atención Primaria Concepción',
    address: 'CESFAM correspondiente al sector',
    distance: '1,3 km',
    hours: 'Lun a vie 08:00 - 17:00',
    phone: 'Salud Responde 600 360 7777',
    description: 'Atención básica de salud y derivaciones.',
    x: '45%', y: '57%'
  },
  {
    id: 19,
    city: 'La Serena',
    category: 'apoyo-social',
    name: 'Orientación Social La Serena',
    address: 'Oficina social municipal correspondiente',
    distance: '1,2 km',
    hours: 'Lun a vie 09:00 - 14:00',
    phone: '+56 51 000 0000',
    description: 'Apoyo para evaluación social, beneficios y derivaciones.',
    x: '50%', y: '40%'
  },
  {
    id: 20,
    city: 'La Serena',
    category: 'ropa',
    name: 'Banco de Ropa y Abrigo',
    address: 'Sector centro, dirección referencial',
    distance: '1,9 km',
    hours: 'Mié 10:00 - 13:00',
    phone: '+56 51 000 0000',
    description: 'Entrega de ropa de abrigo y orientación de apoyo social.',
    x: '68%', y: '58%'
  },
  {
    id: 21,
    city: 'San Antonio',
    category: 'refugio',
    name: 'Ruta Social San Antonio',
    address: 'Coordinación territorial según disponibilidad',
    distance: '0,6 km',
    hours: 'Atención según activación local',
    phone: '800 104 777 opción 0',
    description: 'Orientación y apoyo en calle para personas expuestas a bajas temperaturas o riesgo social.',
    x: '55%', y: '46%'
  },
  {
    id: 22,
    city: 'San Antonio',
    category: 'alimentacion',
    name: 'Entrega de Alimentación Comunitaria',
    address: 'Sector centro de San Antonio, dirección referencial',
    distance: '1,4 km',
    hours: 'Lun a vie 12:30 - 14:30',
    phone: '+56 35 000 0000',
    description: 'Apoyo de alimentación y derivación hacia redes municipales.',
    x: '38%', y: '62%'
  }
];

const legacyCategory = localStorage.getItem('redApoyoCategory') || '';
let storedCategories = [];
try {
  storedCategories = JSON.parse(localStorage.getItem('redApoyoCategories') || '[]');
} catch (error) {
  storedCategories = [];
}

const state = {
  step: 1,
  user: JSON.parse(localStorage.getItem('redApoyoUser') || '{}'),
  selectedCategories: Array.isArray(storedCategories) && storedCategories.length
    ? storedCategories
    : (legacyCategory ? [legacyCategory] : []),
  selectedCity: localStorage.getItem('redApoyoCity') || 'Valparaíso',
  activeServiceId: null,
  saved: JSON.parse(localStorage.getItem('redApoyoSaved') || '[]')
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

function getCategory(id) {
  return categories.find((category) => category.id === id) || categories[0];
}

function getSelectedCategories() {
  return Array.isArray(state.selectedCategories) ? state.selectedCategories : [];
}

function getSelectedCategoryLabels() {
  const selected = getSelectedCategories();
  if (!selected.length) return 'ninguna necesidad seleccionada';
  return selected.map((id) => getCategory(id).label).join(', ');
}

function saveSelectedCategories() {
  localStorage.setItem('redApoyoCategories', JSON.stringify(state.selectedCategories));
  if (state.selectedCategories.length) {
    localStorage.setItem('redApoyoCategory', state.selectedCategories[0]);
  } else {
    localStorage.removeItem('redApoyoCategory');
  }
}

function getFilteredServices() {
  const city = $('#cityFilter')?.value || state.selectedCity;
  const categoryFilter = $('#categoryFilter')?.value || 'seleccionadas';
  const selected = getSelectedCategories();

  return services.filter((service) => {
    const matchesCity = city === 'todas' || service.city === city;
    let matchesCategory = true;

    if (categoryFilter === 'seleccionadas') {
      matchesCategory = selected.length ? selected.includes(service.category) : true;
    }

    if (categoryFilter === 'todas') {
      matchesCategory = true;
    }

    if (categoryFilter !== 'seleccionadas' && categoryFilter !== 'todas') {
      matchesCategory = service.category === categoryFilter;
    }

    return matchesCity && matchesCategory;
  });
}

function init() {
  populateSelects();
  renderHomeServices();
  renderNeedCards();
  bindEvents();
  prefillUser();
  updateProgress();
  updateNeedSelectionUI(false);
  renderResults();
}

function populateSelects() {
  const cityOptions = cities.map((city) => `<option value="${city}">${city}</option>`).join('');
  $('#city').innerHTML = `<option value="">Selecciona una ciudad</option>${cityOptions}`;
  $('#cityFilter').innerHTML = cityOptions;
  populateCategoryFilter();

  $('#city').value = state.user.city || state.selectedCity;
  $('#cityFilter').value = state.selectedCity;
}

function populateCategoryFilter() {
  const selectedLabels = getSelectedCategories().length ? 'Necesidades seleccionadas' : 'Todas las redes';
  $('#categoryFilter').innerHTML = `
    <option value="seleccionadas">${selectedLabels}</option>
    <option value="todas">Todas las redes de apoyo</option>
    ${categories.map((category) => `<option value="${category.id}">${category.label}</option>`).join('')}
  `;
  $('#categoryFilter').value = 'seleccionadas';
}

function renderHomeServices() {
  $('#homeServiceGrid').innerHTML = categories.map((category) => `
    <button class="service-card" type="button" data-category-shortcut="${category.id}" style="--tag-color:${category.color};--tag-bg:${category.bg}">
      <div class="service-card__icon" style="background:${category.bg};color:${category.color}">${category.icon}</div>
      <h3>${category.label}</h3>
      <p>${category.short}</p>
    </button>
  `).join('');
}

function renderNeedCards() {
  const selected = getSelectedCategories();
  $('#needGrid').innerHTML = categories.map((category) => `
    <button class="need-card ${selected.includes(category.id) ? 'selected' : ''}" type="button" data-category="${category.id}" aria-pressed="${selected.includes(category.id)}">
      <div class="need-card__icon" style="background:${category.bg};color:${category.color}">${category.icon}</div>
      <h3>${category.label}</h3>
      <p>${category.short}</p>
    </button>
  `).join('');
}

function bindEvents() {
  $('.nav-toggle').addEventListener('click', () => {
    const nav = $('#navLinks');
    const isOpen = nav.classList.toggle('open');
    $('.nav-toggle').setAttribute('aria-expanded', isOpen.toString());
  });

  $$('[data-go-search]').forEach((button) => {
    button.addEventListener('click', () => {
      goToStep(1);
      $('#buscador').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  $('#homeServiceGrid').addEventListener('click', (event) => {
    const shortcut = event.target.closest('[data-category-shortcut]');
    if (!shortcut) return;
    state.selectedCategories = [shortcut.dataset.categoryShortcut];
    saveSelectedCategories();
    updateNeedSelectionUI(true);
    goToStep(2);
    $('#buscador').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  $('#userForm').addEventListener('submit', (event) => {
    event.preventDefault();
    if (!validateUserForm()) return;

    state.user = {
      name: $('#name').value.trim(),
      age: $('#age').value.trim(),
      phone: $('#phone').value.trim(),
      city: $('#city').value
    };
    state.selectedCity = state.user.city;
    localStorage.setItem('redApoyoUser', JSON.stringify(state.user));
    localStorage.setItem('redApoyoCity', state.selectedCity);
    $('#cityFilter').value = state.selectedCity;
    showToast('Datos guardados. Ahora selecciona una o más necesidades.');
    goToStep(2);
  });

  $('#needGrid').addEventListener('click', (event) => {
    const card = event.target.closest('[data-category]');
    if (!card) return;
    toggleNeedSelection(card.dataset.category);
  });

  $('#searchServicesBtn').addEventListener('click', () => {
    if (!getSelectedCategories().length) {
      showToast('Selecciona al menos una necesidad para buscar servicios.');
      return;
    }
    $('#cityFilter').value = state.selectedCity;
    populateCategoryFilter();
    $('#categoryFilter').value = 'seleccionadas';
    renderResults();
    goToStep(3);
    setTimeout(() => $('#results-title').scrollIntoView({ behavior: 'smooth', block: 'center' }), 80);
  });

  $$('[data-back]').forEach((button) => {
    button.addEventListener('click', () => goToStep(Number(button.dataset.back)));
  });

  $('#cityFilter').addEventListener('change', () => {
    state.selectedCity = $('#cityFilter').value;
    localStorage.setItem('redApoyoCity', state.selectedCity);
    renderResults();
  });

  $('#categoryFilter').addEventListener('change', () => {
    renderResults();
  });

  $('#clearFiltersBtn').addEventListener('click', () => {
    $('#cityFilter').value = state.user.city || 'Valparaíso';
    $('#categoryFilter').value = 'seleccionadas';
    state.selectedCity = $('#cityFilter').value;
    localStorage.setItem('redApoyoCity', state.selectedCity);
    renderResults();
  });
}

function prefillUser() {
  if (state.user.name) $('#name').value = state.user.name;
  if (state.user.age) $('#age').value = state.user.age;
  if (state.user.phone) $('#phone').value = state.user.phone;
  if (state.user.city) $('#city').value = state.user.city;
}

function validateUserForm() {
  let valid = true;
  const name = $('#name').value.trim();
  const age = $('#age').value.trim();
  const city = $('#city').value;
  const privacy = $('#privacy').checked;

  setError('name', '');
  setError('age', '');
  setError('city', '');
  setError('privacy', '');

  if (name.length < 3) {
    setError('name', 'Ingresa un nombre o apodo de al menos 3 caracteres.');
    valid = false;
  }

  if (!age || Number(age) < 0 || Number(age) > 120) {
    setError('age', 'Ingresa una edad válida.');
    valid = false;
  }

  if (!city) {
    setError('city', 'Selecciona la ciudad donde te encuentras.');
    valid = false;
  }

  if (!privacy) {
    setError('privacy', 'Debes aceptar el uso mínimo de datos para continuar.');
    valid = false;
  }

  if (!valid) showToast('Revisa los campos marcados para continuar.');
  return valid;
}

function setError(field, message) {
  const error = document.querySelector(`[data-error="${field}"]`);
  if (error) error.textContent = message;
}

function toggleNeedSelection(categoryId) {
  const selected = getSelectedCategories();

  if (selected.includes(categoryId)) {
    state.selectedCategories = selected.filter((id) => id !== categoryId);
  } else {
    state.selectedCategories = [...selected, categoryId];
  }

  saveSelectedCategories();
  updateNeedSelectionUI(true);
}

function updateNeedSelectionUI(showMessage = true) {
  const selected = getSelectedCategories();
  const labels = selected.map((id) => getCategory(id).label);

  if (!selected.length) {
    $('#redirectAlert').innerHTML = 'Selecciona una o más necesidades para continuar.';
    $('#selectedNeedsSummary').innerHTML = 'Aún no has seleccionado necesidades.';
    $('#searchServicesBtn').disabled = true;
  } else {
    $('#redirectAlert').innerHTML = `✅ Te llevamos a las secciones de <strong>${labels.join(', ')}</strong>. Al continuar verás opciones cercanas en ${state.selectedCity}.`;
    $('#selectedNeedsSummary').innerHTML = `Necesidades seleccionadas: <strong>${labels.join(', ')}</strong>`;
    $('#searchServicesBtn').disabled = false;
  }

  $$('.need-card').forEach((card) => {
    const isSelected = selected.includes(card.dataset.category);
    card.classList.toggle('selected', isSelected);
    card.setAttribute('aria-pressed', isSelected.toString());
  });

  populateCategoryFilter();

  if (showMessage) {
    showToast(selected.length ? `Selección actual: ${labels.join(', ')}` : 'No hay necesidades seleccionadas.');
  }
}

function goToStep(step) {
  state.step = step;
  $$('.step').forEach((stepElement) => {
    stepElement.classList.toggle('step--active', Number(stepElement.dataset.step) === step);
  });
  updateProgress();
}

function updateProgress() {
  $$('.progress__item').forEach((item) => {
    const progressStep = Number(item.dataset.progress);
    item.classList.toggle('active', progressStep === state.step);
    item.classList.toggle('done', progressStep < state.step);
  });
}

function renderResults() {
  const list = $('#resultsList');
  const map = $('#fakeMap');
  const city = $('#cityFilter')?.value || state.selectedCity;
  const categoryFilter = $('#categoryFilter')?.value || 'seleccionadas';
  const filtered = getFilteredServices();
  const selectedLabels = getSelectedCategoryLabels();
  let summaryText = `Hemos encontrado ${filtered.length} servicio(s) disponibles en ${city}.`;

  if (categoryFilter === 'seleccionadas' && getSelectedCategories().length) {
    summaryText = `Hemos encontrado ${filtered.length} servicio(s) para las necesidades seleccionadas: ${selectedLabels}, en ${city}.`;
  }

  if (categoryFilter !== 'seleccionadas' && categoryFilter !== 'todas') {
    summaryText = `Hemos encontrado ${filtered.length} servicio(s) de ${getCategory(categoryFilter).label} en ${city}.`;
  }

  if (categoryFilter === 'todas') {
    summaryText = `Hemos encontrado ${filtered.length} servicio(s) de todas las redes disponibles en ${city}.`;
  }

  $('#mapCityLabel').textContent = city;
  $('#resultsSummary').textContent = summaryText;

  if (!filtered.length) {
    list.innerHTML = `
      <div class="empty-state">
        <h4>No encontramos resultados para este filtro.</h4>
        <p>Prueba otra categoría o comunícate con la red local. Para emergencias sociales en calle, llama al 800 104 777 opción 0.</p>
      </div>
    `;
    clearPins();
    $('#detailCard').innerHTML = `<div class="detail-body"><h4>Sin resultados</h4><p>Cambia los filtros para ver redes disponibles.</p></div>`;
    return;
  }

  state.activeServiceId = state.activeServiceId && filtered.some((service) => service.id === state.activeServiceId)
    ? state.activeServiceId
    : filtered[0].id;

  list.innerHTML = filtered.map((service) => resultCardTemplate(service)).join('');
  list.querySelectorAll('.result-card').forEach((card) => {
    card.addEventListener('click', () => selectService(Number(card.dataset.id)));
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        selectService(Number(card.dataset.id));
      }
    });
  });
  list.querySelectorAll('[data-save]').forEach((button) => {
    button.addEventListener('click', (event) => {
      event.stopPropagation();
      toggleSaved(Number(button.dataset.save));
    });
  });

  renderPins(filtered);
  renderDetail(filtered.find((service) => service.id === state.activeServiceId) || filtered[0]);
}

function resultCardTemplate(service) {
  const category = getCategory(service.category);
  const isActive = service.id === state.activeServiceId;
  const isSaved = state.saved.includes(service.id);

  return `
    <article class="result-card ${isActive ? 'active' : ''}" tabindex="0" data-id="${service.id}" aria-label="${service.name}">
      <div class="result-thumb" style="--thumb-bg:linear-gradient(135deg, ${category.bg}, #ffffff)"></div>
      <div>
        <h4>${service.name}</h4>
        <div class="result-meta">
          <span>📍 ${service.address}</span>
          <span>⌖ ${service.distance}</span>
          <span>🕒 ${service.hours}</span>
        </div>
      </div>
      <div class="result-actions">
        <span class="tag" style="--tag-color:${category.color};--tag-bg:${category.bg}">${category.label}</span>
        <button class="icon-btn ${isSaved ? 'saved' : ''}" type="button" data-save="${service.id}" aria-label="Guardar favorito">★</button>
      </div>
    </article>
  `;
}

function clearPins() {
  $$('.pin').forEach((pin) => pin.remove());
}

function renderPins(filtered) {
  clearPins();
  const map = $('#fakeMap');
  filtered.forEach((service) => {
    const category = getCategory(service.category);
    const pin = document.createElement('button');
    pin.className = `pin ${service.id === state.activeServiceId ? 'active' : ''}`;
    pin.type = 'button';
    pin.style.setProperty('--x', service.x);
    pin.style.setProperty('--y', service.y);
    pin.style.setProperty('--pin', category.color);
    pin.setAttribute('aria-label', service.name);
    pin.innerHTML = `<span>${category.icon}</span>`;
    pin.addEventListener('click', () => selectService(service.id));
    map.appendChild(pin);
  });
}

function selectService(id) {
  state.activeServiceId = id;
  const filtered = getFilteredServices();
  const service = filtered.find((item) => item.id === id);
  if (!service) return;

  $$('.result-card').forEach((card) => {
    card.classList.toggle('active', Number(card.dataset.id) === id);
  });
  $$('.pin').forEach((pin) => pin.classList.remove('active'));
  renderPins(filtered);
  renderDetail(service);
}

function renderDetail(service) {
  const category = getCategory(service.category);
  const saved = state.saved.includes(service.id);
  $('#detailCard').innerHTML = `
    <div class="detail-hero" style="background:linear-gradient(135deg, ${category.bg}, #fff5df)"></div>
    <div class="detail-body">
      <div style="display:flex;justify-content:space-between;gap:.75rem;align-items:flex-start;">
        <h4>${service.name}</h4>
        <span class="tag" style="--tag-color:${category.color};--tag-bg:${category.bg}">${category.label}</span>
      </div>
      <ul class="detail-list">
        <li>📍 ${service.address}</li>
        <li>⌖ ${service.distance} de tu ubicación aproximada</li>
        <li>🕒 ${service.hours}</li>
        <li>☎ ${service.phone}</li>
      </ul>
      <p>${service.description}</p>
      ${service.verified ? `<span class="status-pill">${service.verified}</span>` : '<span class="status-pill">Dato referencial: verificar antes de asistir</span>'}
      <div class="detail-actions">
        <a class="btn btn--primary" href="tel:${service.phone.replace(/[^0-9+]/g, '')}">Llamar</a>
        <button class="btn btn--ghost" type="button" onclick="toggleSaved(${service.id})">${saved ? 'Guardado' : 'Guardar'}</button>
      </div>
    </div>
  `;
}

function toggleSaved(id) {
  if (state.saved.includes(id)) {
    state.saved = state.saved.filter((savedId) => savedId !== id);
    showToast('Servicio eliminado de favoritos.');
  } else {
    state.saved.push(id);
    showToast('Servicio guardado en favoritos.');
  }
  localStorage.setItem('redApoyoSaved', JSON.stringify(state.saved));
  renderResults();
}

function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('show'), 2900);
}

init();
