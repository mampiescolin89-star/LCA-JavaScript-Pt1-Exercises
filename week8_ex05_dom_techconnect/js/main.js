const state = {
  developers: [],
  filteredDevelopers: [],
  currentView: 'cards',
};

const dom = {
  searchInput: document.getElementById('searchInput'),
  countBadge: document.getElementById('developer-count'),
  cardsContainer: document.getElementById('cardsContainer'),
  tableWrapper: document.getElementById('tableWrapper'),
  tableBody: document.getElementById('tableBody'),
  viewCardsBtn: document.getElementById('viewCardsBtn'),
  viewTableBtn: document.getElementById('viewTableBtn'),
  addDeveloperForm: document.getElementById('addDeveloperForm'),
  developerName: document.getElementById('developerName'),
  developerRole: document.getElementById('developerRole'),
  developerSkills: document.getElementById('developerSkills'),
  developerLocation: document.getElementById('developerLocation'),
  developerAvailable: document.getElementById('developerAvailable'),
};

function fetchDevelopers() {
  fetch('developers.json')
    .then((response) => {
      if (!response.ok) {
        throw new Error('Unable to load developer data.');
      }
      return response.json();
    })
    .then((data) => {
      state.developers = data.map((developer) => ({
        ...developer,
        skills: Array.isArray(developer.skills) ? developer.skills : developer.skills.split(',').map((skill) => skill.trim()),
      }));
      state.filteredDevelopers = [...state.developers];
      renderDirectory();
    })
    .catch((error) => {
      dom.cardsContainer.innerHTML = `<div class="col-12"><div class="alert alert-danger">${error.message}</div></div>`;
    });
}

function createSkillList(skills) {
  return skills.map((skill) => `<span class="badge bg-secondary me-1 mb-1">${skill}</span>`).join('');
}

function createStatusBadge(available) {
  const badgeClass = available ? 'badge-available' : 'badge-unavailable';
  const label = available ? 'Available' : 'Not available';
  return `<span class="badge ${badgeClass}">${label}</span>`;
}

function renderCards() {
  if (!state.filteredDevelopers.length) {
    dom.cardsContainer.innerHTML = `<div class="col-12"><div class="alert alert-info">No developers match your search.</div></div>`;
    return;
  }

  dom.cardsContainer.innerHTML = state.filteredDevelopers
    .map((developer) => {
      return `
        <div class="col-md-6 col-lg-4">
          <article class="developer-card card h-100 shadow-sm">
            <div class="card-body d-flex flex-column">
              <div class="mb-3">
                <h3 class="h5 mb-1">${developer.name}</h3>
                <p class="text-muted small mb-2">${developer.role}</p>
                ${createStatusBadge(developer.available)}
              </div>
              <div class="mb-3">
                <p class="developer-label mb-1">Skills</p>
                <div>${createSkillList(developer.skills)}</div>
              </div>
              <p class="text-muted mb-4"><strong>Location:</strong> ${developer.location}</p>
              <button type="button" class="btn btn-outline-primary mt-auto toggle-availability" data-id="${developer.id}">${developer.available ? 'Mark unavailable' : 'Mark available'}</button>
            </div>
          </article>
        </div>
      `;
    })
    .join('');
}

function renderTable() {
  if (!state.filteredDevelopers.length) {
    dom.tableBody.innerHTML = `<tr><td colspan="5" class="text-center py-4 text-muted">No developers match your search.</td></tr>`;
    return;
  }

  dom.tableBody.innerHTML = state.filteredDevelopers
    .map((developer) => {
      return `
        <tr>
          <td>${developer.name}</td>
          <td>${developer.role}</td>
          <td>${developer.skills.join(', ')}</td>
          <td>${developer.location}</td>
          <td>
            <div class="d-flex flex-column gap-2">
              ${createStatusBadge(developer.available)}
              <button type="button" class="btn btn-sm btn-outline-primary toggle-availability" data-id="${developer.id}">${developer.available ? 'Mark unavailable' : 'Mark available'}</button>
            </div>
          </td>
        </tr>
      `;
    })
    .join('');
}

function renderDirectory() {
  state.filteredDevelopers = state.developers.filter((developer) => {
    const searchValue = dom.searchInput.value.trim().toLowerCase();
    if (!searchValue) {
      return true;
    }
    const nameMatch = developer.name.toLowerCase().includes(searchValue);
    const roleMatch = developer.role.toLowerCase().includes(searchValue);
    const skillsMatch = developer.skills.some((skill) => skill.toLowerCase().includes(searchValue));
    return nameMatch || roleMatch || skillsMatch;
  });

  dom.countBadge.textContent = state.filteredDevelopers.length;
  renderCards();
  renderTable();
  updateViewButtons();
}

function updateViewButtons() {
  if (state.currentView === 'cards') {
    dom.cardsContainer.parentElement.classList.remove('d-none');
    dom.tableWrapper.classList.add('d-none');
    dom.viewCardsBtn.classList.add('active');
    dom.viewTableBtn.classList.remove('active');
    dom.viewCardsBtn.classList.remove('btn-outline-primary');
    dom.viewCardsBtn.classList.add('btn-primary');
    dom.viewTableBtn.classList.add('btn-outline-primary');
    dom.viewTableBtn.classList.remove('btn-primary');
  } else {
    dom.cardsContainer.parentElement.classList.add('d-none');
    dom.tableWrapper.classList.remove('d-none');
    dom.viewTableBtn.classList.add('active');
    dom.viewCardsBtn.classList.remove('active');
    dom.viewTableBtn.classList.remove('btn-outline-primary');
    dom.viewTableBtn.classList.add('btn-primary');
    dom.viewCardsBtn.classList.add('btn-outline-primary');
    dom.viewCardsBtn.classList.remove('btn-primary');
  }
}

function handleViewToggle(event) {
  const target = event.target;
  if (target.id === 'viewCardsBtn') {
    state.currentView = 'cards';
    updateViewButtons();
  }
  if (target.id === 'viewTableBtn') {
    state.currentView = 'table';
    updateViewButtons();
  }
}

function handleAvailabilityToggle(event) {
  const button = event.target.closest('.toggle-availability');
  if (!button) return;

  const developerId = Number(button.dataset.id);
  const developer = state.developers.find((item) => item.id === developerId);
  if (!developer) return;

  developer.available = !developer.available;
  renderDirectory();
}

function parseSkills(skillsValue) {
  return skillsValue
    .split(',')
    .map((skill) => skill.trim())
    .filter(Boolean);
}

function validateInput(input) {
  if (!input.value.trim()) {
    input.classList.add('is-invalid');
    return false;
  }
  input.classList.remove('is-invalid');
  return true;
}

function handleFormSubmit(event) {
  event.preventDefault();
  const isNameValid = validateInput(dom.developerName);
  const isRoleValid = validateInput(dom.developerRole);
  const isLocationValid = validateInput(dom.developerLocation);
  const skills = parseSkills(dom.developerSkills.value);

  if (!skills.length) {
    dom.developerSkills.classList.add('is-invalid');
  } else {
    dom.developerSkills.classList.remove('is-invalid');
  }

  if (!isNameValid || !isRoleValid || !isLocationValid || !skills.length) {
    return;
  }

  const newDeveloper = {
    id: Date.now(),
    name: dom.developerName.value.trim(),
    role: dom.developerRole.value.trim(),
    skills,
    location: dom.developerLocation.value.trim(),
    available: dom.developerAvailable.checked,
  };

  state.developers.unshift(newDeveloper);
  dom.addDeveloperForm.reset();
  state.currentView = 'cards';
  renderDirectory();
}

function initEventListeners() {
  dom.searchInput.addEventListener('input', renderDirectory);
  dom.viewCardsBtn.addEventListener('click', handleViewToggle);
  dom.viewTableBtn.addEventListener('click', handleViewToggle);
  dom.cardsContainer.parentElement.addEventListener('click', handleAvailabilityToggle);
  dom.tableBody.addEventListener('click', handleAvailabilityToggle);
  dom.addDeveloperForm.addEventListener('submit', handleFormSubmit);
}

function init() {
  initEventListeners();
  fetchDevelopers();
}

init();
