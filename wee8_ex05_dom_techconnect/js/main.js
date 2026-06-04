console.log('main.js is running');

document.addEventListener('DOMContentLoaded', () => {

  const searchInput = document.getElementById('searchInput');
  const toggleViewBtn = document.getElementById('toggleViewBtn');
  const directoryContainer = document.getElementById('directoryContainer');
  const devCount = document.getElementById('devCount');
  const addDevForm = document.getElementById('addDevForm');

  let developers = [];
  let currentView = 'card';

  fetch('developers.json')
    .then(response => response.json())
    .then(data => {
      developers = data;
      renderDirectory(developers);
    });

  // LIVE SEARCH
  searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase();
    const filtered = developers.filter(dev => {
      return (
        dev.name.toLowerCase().includes(query) ||
        dev.role.toLowerCase().includes(query) ||
        dev.skills.some(skill => skill.toLowerCase().includes(query))
      );
    });
    renderDirectory(filtered);
  });

  // VIEW TOGGLE
  toggleViewBtn.addEventListener('click', () => {
    if (currentView === 'card') {
      currentView = 'table';
      toggleViewBtn.textContent = 'Switch to Card View';
    } else {
      currentView = 'card';
      toggleViewBtn.textContent = 'Switch to Table View';
    }
    const query = searchInput.value.toLowerCase();
    const filtered = developers.filter(dev => {
      return (
        dev.name.toLowerCase().includes(query) ||
        dev.role.toLowerCase().includes(query) ||
        dev.skills.some(skill => skill.toLowerCase().includes(query))
      );
    });
    renderDirectory(filtered);
  });

  // ADD DEVELOPER FORM
  addDevForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameInput = document.getElementById('devName');
    const roleInput = document.getElementById('devRole');
    const skillsInput = document.getElementById('devSkills');

    const name = nameInput.value.trim();
    const role = roleInput.value.trim();
    const skills = skillsInput.value.trim();

    let valid = true;

    if (name === '') {
      nameInput.classList.add('is-invalid');
      valid = false;
    } else {
      nameInput.classList.remove('is-invalid');
      nameInput.classList.add('is-valid');
    }

    if (role === '') {
      roleInput.classList.add('is-invalid');
      valid = false;
    } else {
      roleInput.classList.remove('is-invalid');
      roleInput.classList.add('is-valid');
    }

    if (skills === '') {
      skillsInput.classList.add('is-invalid');
      valid = false;
    } else {
      skillsInput.classList.remove('is-invalid');
      skillsInput.classList.add('is-valid');
    }

    if (!valid) return;

    const newDev = {
      id: developers.length + 1,
      name: name,
      role: role,
      skills: skills.split(',').map(s => s.trim()),
      available: true
    };

    developers.push(newDev);
    renderDirectory(developers);

    addDevForm.reset();
    nameInput.classList.remove('is-valid');
    roleInput.classList.remove('is-valid');
    skillsInput.classList.remove('is-valid');
  });

  function renderDirectory(devList) {
    directoryContainer.innerHTML = '';
    devCount.textContent = `Showing ${devList.length} developers`;

    if (currentView === 'card') {
      directoryContainer.className = 'row g-3';
      devList.forEach(dev => {
        const col = document.createElement('div');
        col.className = 'col-md-4 col-sm-6';

        col.innerHTML = `
          <div class="card h-100 shadow-sm">
            <div class="card-body">
              <h5 class="card-title">${dev.name}</h5>
              <p class="card-text text-muted mb-1">${dev.role}</p>
              <p class="card-text mb-2">
                ${dev.skills.map(skill => `<span class="badge bg-secondary me-1">${skill}</span>`).join('')}
              </p>
              <div class="hire-badge">
                ${dev.available ? '<span class="badge bg-success">Available for Hire</span>' : ''}
              </div>
              <div class="mt-3">
                <button class="btn btn-sm btn-outline-dark hire-toggle">Toggle Hire Status</button>
              </div>
            </div>
          </div>
        `;

        const toggleBtn = col.querySelector('.hire-toggle');
        const hireBadge = col.querySelector('.hire-badge');

        toggleBtn.addEventListener('click', () => {
          dev.available = !dev.available;
          if (dev.available) {
            hireBadge.innerHTML = '<span class="badge bg-success">Available for Hire</span>';
          } else {
            hireBadge.innerHTML = '';
          }
        });

        directoryContainer.appendChild(col);
      });

    } else {
      directoryContainer.className = '';
      directoryContainer.innerHTML = `
        <table class="table table-hover">
          <thead class="table-dark">
            <tr>
              <th>Name</th>
              <th>Role</th>
              <th>Skills</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            ${devList.map(dev => `
              <tr>
                <td>${dev.name}</td>
                <td>${dev.role}</td>
                <td>${dev.skills.join(', ')}</td>
                <td>${dev.available ? '<span class="badge bg-success">Available</span>' : '<span class="badge bg-secondary">Unavailable</span>'}</td>
                <td><button class="btn btn-sm btn-outline-dark hire-toggle">Toggle</button></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      `;

      directoryContainer.querySelectorAll('.hire-toggle').forEach((btn, index) => {
        btn.addEventListener('click', () => {
          devList[index].available = !devList[index].available;
          renderDirectory(devList);
        });
      });
    }
  }

});