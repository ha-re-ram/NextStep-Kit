(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const primaryNav = document.querySelector('#primary-nav');
  if (menuButton && primaryNav) {
    menuButton.addEventListener('click', () => {
      const expanded = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!expanded));
      primaryNav.classList.toggle('is-open', !expanded);
    });
    primaryNav.addEventListener('click', (event) => {
      if (event.target.closest('a')) {
        menuButton.setAttribute('aria-expanded', 'false');
        primaryNav.classList.remove('is-open');
      }
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && primaryNav.classList.contains('is-open')) {
        menuButton.setAttribute('aria-expanded', 'false');
        primaryNav.classList.remove('is-open');
        menuButton.focus();
      }
    });
  }

  const year = document.querySelector('#copyright-year');
  if (year) year.textContent = String(new Date().getFullYear());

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

  function showStorageMessage() {
    const message = document.querySelector('#storage-message');
    if (message) {
      message.textContent = 'Your browser could not save this change. Check your browser storage settings.';
      message.hidden = false;
    }
  }

  const checklist = [...document.querySelectorAll('#cv-checklist input[type="checkbox"]')];
  const progressTrack = document.querySelector('.progress-track');
  if (checklist.length && progressTrack) {
    const progressFill = document.querySelector('#progress-fill');
    const progressText = document.querySelector('#progress-text');
    const progressPercent = document.querySelector('#progress-percent');
    const saved = readLocal('nextstep-checklist-v1', []);
    checklist.forEach((item, index) => {
      item.checked = Array.isArray(saved) && saved[index] === true;
      item.addEventListener('change', updateChecklist);
    });

    function updateChecklist() {
      const done = checklist.filter((item) => item.checked).length;
      const percent = Math.round((done / checklist.length) * 100);
      if (progressFill) progressFill.style.width = `${percent}%`;
      if (progressTrack) progressTrack.setAttribute('aria-valuenow', String(percent));
      if (progressText) progressText.textContent = `${done} of ${checklist.length} complete`;
      if (progressPercent) progressPercent.textContent = `${percent}%`;
      if (!writeLocal('nextstep-checklist-v1', checklist.map((item) => item.checked))) showStorageMessage();
    }
    updateChecklist();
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
    let previousIndex = 0;
    questionButton.addEventListener('click', () => {
      let nextIndex = Math.floor(Math.random() * questions.length);
      if (questions.length > 1 && nextIndex === previousIndex) nextIndex = (nextIndex + 1) % questions.length;
      previousIndex = nextIndex;
      questionOutput.textContent = questions[nextIndex];
      const count = document.querySelector('#question-count');
      if (count) count.textContent = `${String(nextIndex + 1).padStart(2, '0')} / ${String(questions.length).padStart(2, '0')}`;
    });
  }

  const form = document.querySelector('#tracker-form');
  const list = document.querySelector('#application-list');
  if (form && list) {
    let applications = readLocal('nextstep-applications-v1', []);
    if (!Array.isArray(applications)) applications = [];

    function saveAndRender() {
      if (!writeLocal('nextstep-applications-v1', applications)) showStorageMessage();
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
        ['Interested', 'Applied', 'Interview', 'Done'].forEach((value) => {
          const option = document.createElement('option');
          option.value = value;
          option.textContent = value;
          option.selected = value === application.status;
          select.append(option);
        });
        select.addEventListener('change', () => {
          applications[index].status = select.value;
          if (!writeLocal('nextstep-applications-v1', applications)) showStorageMessage();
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

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const roleInput = form.querySelector('#role-name');
      const statusInput = form.querySelector('#role-status');
      const role = roleInput.value.trim();
      if (!role) return;
      applications.unshift({ role, status: statusInput.value });
      saveAndRender();
      form.reset();
      roleInput.focus();
    });

    renderApplications();
  }
})();
