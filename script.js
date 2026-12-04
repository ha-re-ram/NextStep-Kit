(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const primaryNav = document.querySelector('#primary-nav');
  if (menuButton && primaryNav) {
    function closeMenu() {
      menuButton.setAttribute('aria-expanded', 'false');
      primaryNav.classList.remove('is-open');
    }

    menuButton.addEventListener('click', () => {
      const expanded = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!expanded));
      primaryNav.classList.toggle('is-open', !expanded);
    });

    primaryNav.addEventListener('click', (event) => {
      if (event.target.closest('a')) {
        closeMenu();
      }
    });

    document.addEventListener('click', (event) => {
      if (
        primaryNav.classList.contains('is-open') &&
        !primaryNav.contains(event.target) &&
        !menuButton.contains(event.target)
      ) {
        closeMenu();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && primaryNav.classList.contains('is-open')) {
        closeMenu();
        menuButton.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 740 && primaryNav.classList.contains('is-open')) {
        closeMenu();
      }
    });
  }

  const currentYear = String(new Date().getFullYear());
  document.querySelectorAll('[data-copyright-year], #copyright-year').forEach((el) => {
    el.textContent = currentYear;
  });

  function readLocal(key, fallback) {
    try {
      const stored = localStorage.getItem(key);
      return stored === null ? fallback : JSON.parse(stored);
    } catch {
      return fallback;
    }
  }

  function writeLocal(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  }

  function setStorageMessage(selector, show) {
    const message = document.querySelector(selector);
    if (!message) return;
    if (show) {
      message.textContent = 'Your browser could not save this change. Check your browser storage settings.';
      message.hidden = false;
    } else {
      message.textContent = '';
      message.hidden = true;
    }
  }

  const checklist = [...document.querySelectorAll('#cv-checklist input[type="checkbox"]')];
  const progressTrack = document.querySelector('.progress-track');
  if (checklist.length && progressTrack) {
    const progressFill = document.querySelector('#progress-fill');
    const progressText = document.querySelector('#progress-text');
    const progressPercent = document.querySelector('#progress-percent');
    const saved = readLocal('nextstep-checklist-v1', null);

    checklist.forEach((item, index) => {
      const key = item.dataset.check;
      if (Array.isArray(saved)) {
        item.checked = saved[index] === true;
      } else if (saved && typeof saved === 'object' && key) {
        item.checked = saved[key] === true;
      }
      item.addEventListener('change', () => {
        renderChecklist();
        const payload = {};
        checklist.forEach((checkbox, idx) => {
          const id = checkbox.dataset.check || String(idx);
          payload[id] = checkbox.checked;
        });
        const ok = writeLocal('nextstep-checklist-v1', payload);
        setStorageMessage('#checklist-storage-message', !ok);
      });
    });

    function renderChecklist() {
      const done = checklist.filter((item) => item.checked).length;
      const percent = Math.round((done / checklist.length) * 100);
      if (progressFill) progressFill.style.width = `${percent}%`;
      progressTrack.setAttribute('aria-valuenow', String(percent));
      if (progressText) progressText.textContent = `${done} of ${checklist.length} complete`;
      if (progressPercent) progressPercent.textContent = `${percent}%`;
    }

    renderChecklist();
  }

  const questionButton = document.querySelector('#next-question');
  const questionOutput = document.querySelector('#practice-question');
  if (questionButton && questionOutput) {
    const questions = [
      'Tell me about a time you solved a problem.',
      'What is something you learned recently, and how did you learn it?',
      'Tell me about a time you worked with someone whose approach differed from yours.',
      'What kind of work helps you do your best?',
      'Describe a mistake you made and what you changed afterward.',
      'How do you decide what to work on first when several tasks are due?',
      'What would you like to learn in your next role?',
      'Tell me about a time you took initiative.'
    ];

    function buildDeck(excludeIndex) {
      const indices = questions.map((_, idx) => idx).filter((idx) => idx !== excludeIndex);
      for (let i = indices.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [indices[i], indices[j]] = [indices[j], indices[i]];
      }
      return indices;
    }

    let currentIndex = 0;
    let deck = buildDeck(currentIndex);

    questionButton.addEventListener('click', () => {
      if (deck.length === 0) {
        deck = buildDeck(currentIndex);
      }
      const nextIndex = deck.shift();
      currentIndex = nextIndex;
      questionOutput.textContent = questions[nextIndex];
      const count = document.querySelector('#question-count');
      if (count) {
        count.textContent = `${String(nextIndex + 1).padStart(2, '0')} / ${String(questions.length).padStart(2, '0')}`;
      }
    });
  }

  const form = document.querySelector('#tracker-form');
  const list = document.querySelector('#application-list');
  if (form && list) {
    const VALID_STATUSES = ['Interested', 'Applied', 'Interview', 'Done'];
    const rawApplications = readLocal('nextstep-applications-v1', []);
    let applications = Array.isArray(rawApplications)
      ? rawApplications
          .filter((item) => item && typeof item === 'object' && typeof item.role === 'string' && item.role.trim())
          .map((item) => ({
            role: item.role.trim().slice(0, 70),
            status: VALID_STATUSES.includes(item.status) ? item.status : 'Interested'
          }))
      : [];

    function saveApplications() {
      const ok = writeLocal('nextstep-applications-v1', applications);
      setStorageMessage('#storage-message', !ok);
    }

    function saveAndRender() {
      saveApplications();
      renderApplications();
    }

    function renderApplications() {
      list.replaceChildren();
      if (applications.length === 0) {
        const empty = document.createElement('p');
        empty.className = 'empty-list';
        empty.textContent = 'Your list is empty. Add an opportunity above.';
        list.append(empty);
        return;
      }
      applications.forEach((application, index) => {
        const row = document.createElement('div');
        row.className = 'application-row';

        const name = document.createElement('span');
        name.className = 'application-name';
        name.textContent = application.role;

        const select = document.createElement('select');
        select.id = `application-status-${index}`;
        select.className = 'application-status';
        select.setAttribute('aria-label', `Status for ${application.role}`);
        VALID_STATUSES.forEach((value) => {
          const option = document.createElement('option');
          option.value = value;
          option.textContent = value;
          option.selected = value === application.status;
          select.append(option);
        });
        select.addEventListener('change', () => {
          applications[index].status = VALID_STATUSES.includes(select.value) ? select.value : 'Interested';
          saveApplications();
        });

        const remove = document.createElement('button');
        remove.className = 'remove-application';
        remove.type = 'button';
        remove.setAttribute('aria-label', `Remove ${application.role}`);
        remove.textContent = '×';
        remove.addEventListener('click', () => {
          applications.splice(index, 1);
          saveAndRender();
        });

        row.append(name, select, remove);
        list.append(row);
      });
    }

    const roleInput = form.querySelector('#role-name');
    const statusInput = form.querySelector('#role-status');
    if (roleInput) {
      roleInput.addEventListener('input', () => {
        roleInput.setCustomValidity('');
      });
    }

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!roleInput || !statusInput) return;
      const role = roleInput.value.trim().slice(0, 70);
      if (!role) {
        roleInput.value = '';
        roleInput.setCustomValidity('Enter a role or company name.');
        roleInput.reportValidity();
        roleInput.focus();
        return;
      }
      const status = VALID_STATUSES.includes(statusInput.value) ? statusInput.value : 'Interested';
      applications.unshift({ role, status });
      saveAndRender();
      form.reset();
      roleInput.focus();
    });

    renderApplications();
  }
})();
