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

  function removeLocal(key) {
    try {
      localStorage.removeItem(key);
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

  async function copyText(text, statusEl, successLabel = 'Copied') {
    if (!text) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const helper = document.createElement('textarea');
        helper.value = text;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.append(helper);
        helper.select();
        document.execCommand('copy');
        helper.remove();
      }
      if (statusEl) {
        statusEl.textContent = successLabel;
        window.setTimeout(() => {
          if (statusEl.textContent === successLabel) statusEl.textContent = '';
        }, 2200);
      }
    } catch {
      if (statusEl) {
        statusEl.textContent = 'Could not copy automatically. Copy the text manually.';
      }
    }
  }

  /* 1. CV Readiness Checklist */
  const checklist = [...document.querySelectorAll('#cv-checklist input[type="checkbox"]')];
  const progressTrack = document.querySelector('.progress-track');
  if (checklist.length && progressTrack) {
    const progressFill = document.querySelector('#progress-fill');
    const progressText = document.querySelector('#progress-text');
    const progressPercent = document.querySelector('#progress-percent');
    const resetChecklistButton = document.querySelector('#reset-checklist');
    const readyBadge = document.querySelector('#checklist-ready');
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
        persistChecklist();
      });
    });

    function persistChecklist() {
      const payload = {};
      checklist.forEach((checkbox, idx) => {
        const id = checkbox.dataset.check || String(idx);
        payload[id] = checkbox.checked;
      });
      const ok = writeLocal('nextstep-checklist-v1', payload);
      setStorageMessage('#checklist-storage-message', !ok);
    }

    function renderChecklist() {
      const done = checklist.filter((item) => item.checked).length;
      const percent = Math.round((done / checklist.length) * 100);
      if (progressFill) progressFill.style.width = `${percent}%`;
      progressTrack.setAttribute('aria-valuenow', String(percent));
      if (progressText) progressText.textContent = `${done} of ${checklist.length} complete`;
      if (progressPercent) progressPercent.textContent = `${percent}%`;
      if (resetChecklistButton) resetChecklistButton.disabled = done === 0;
      if (readyBadge) readyBadge.hidden = done !== checklist.length;
    }

    if (resetChecklistButton) {
      resetChecklistButton.addEventListener('click', () => {
        checklist.forEach((item) => {
          item.checked = false;
        });
        renderChecklist();
        const ok = removeLocal('nextstep-checklist-v1');
        setStorageMessage('#checklist-storage-message', !ok);
      });
    }

    renderChecklist();
  }

  /* 2. CV Bullet Builder */
  const bulletForm = document.querySelector('#bullet-form');
  const bulletVerb = document.querySelector('#bullet-verb');
  const bulletTask = document.querySelector('#bullet-task');
  const bulletResult = document.querySelector('#bullet-result');
  const bulletPreview = document.querySelector('#bullet-preview-text');
  const copyBulletBtn = document.querySelector('#copy-bullet');
  const clearBulletBtn = document.querySelector('#clear-bullet');
  const bulletCopyStatus = document.querySelector('#bullet-copy-status');

  if (bulletForm && bulletVerb && bulletTask && bulletResult && bulletPreview) {
    function formatBullet() {
      const verbRaw = bulletVerb.value.trim();
      const taskRaw = bulletTask.value.trim();
      const resultRaw = bulletResult.value.trim();
      const verb = verbRaw ? verbRaw.charAt(0).toUpperCase() + verbRaw.slice(1) : '';
      const task = taskRaw.replace(/[.]+$/, '');
      const result = resultRaw.replace(/[.]+$/, '');

      let sentence = '';
      if (verb && task) {
        sentence = `${verb} ${task}`;
      } else if (verb) {
        sentence = verb;
      } else if (task) {
        sentence = task.charAt(0).toUpperCase() + task.slice(1);
      }

      if (sentence && result) {
        sentence = `${sentence}, ${result}`;
      } else if (!sentence && result) {
        sentence = result.charAt(0).toUpperCase() + result.slice(1);
      }

      if (sentence) {
        sentence = `${sentence.replace(/\s+/g, ' ').trim()}.`;
      }

      const hasContent = Boolean(verbRaw || taskRaw || resultRaw);
      const readyToCopy = Boolean(verbRaw && taskRaw);

      if (sentence) {
        bulletPreview.textContent = sentence;
        bulletPreview.classList.remove('preview-placeholder');
      } else {
        bulletPreview.textContent = 'Fill in an action and task to preview your bullet.';
        bulletPreview.classList.add('preview-placeholder');
      }

      if (copyBulletBtn) copyBulletBtn.disabled = !readyToCopy;
      if (clearBulletBtn) clearBulletBtn.disabled = !hasContent;
      return sentence;
    }

    document.querySelectorAll('.chip-btn[data-verb]').forEach((chip) => {
      chip.addEventListener('click', () => {
        bulletVerb.value = chip.dataset.verb || '';
        formatBullet();
        bulletTask.focus();
      });
    });

    [bulletVerb, bulletTask, bulletResult].forEach((input) => {
      input.addEventListener('input', formatBullet);
    });

    if (copyBulletBtn) {
      copyBulletBtn.addEventListener('click', () => {
        const text = formatBullet();
        if (text) copyText(text, bulletCopyStatus, 'Bullet copied');
      });
    }

    if (clearBulletBtn) {
      clearBulletBtn.addEventListener('click', () => {
        bulletForm.reset();
        if (bulletCopyStatus) bulletCopyStatus.textContent = '';
        formatBullet();
        bulletVerb.focus();
      });
    }

    formatBullet();
  }

  /* 3. Interview Practice (Filterable Deck + 2:00 Timer + STAR Scratchpad) */
  const questionButton = document.querySelector('#next-question');
  const questionOutput = document.querySelector('#practice-question');
  if (questionButton && questionOutput) {
    const questions = [
      { topic: 'problem', text: 'Tell me about a time you solved a problem.' },
      { topic: 'problem', text: 'How do you decide what to work on first when several tasks are due?' },
      { topic: 'problem', text: 'Describe a situation where a plan changed unexpectedly and how you adjusted.' },
      { topic: 'problem', text: 'Tell me about a time you spotted an issue before others noticed it.' },
      { topic: 'team', text: 'Tell me about a time you worked with someone whose approach differed from yours.' },
      { topic: 'team', text: 'Describe a time you had to explain something clearly to another person or group.' },
      { topic: 'team', text: 'Tell me about a time you helped a teammate or classmate meet a shared deadline.' },
      { topic: 'team', text: 'What kind of team communication helps you do your best work?' },
      { topic: 'growth', text: 'What is something you learned recently, and how did you learn it?' },
      { topic: 'growth', text: 'Describe a mistake you made and what you changed afterward.' },
      { topic: 'growth', text: 'Tell me about a time you took initiative.' },
      { topic: 'growth', text: 'What would you like to learn or improve in your next role?' }
    ];

    const topicButtons = [...document.querySelectorAll('#question-topics [data-topic]')];
    const countEl = document.querySelector('#question-count');
    let activeTopic = 'all';
    let currentIndex = 0;
    let deck = [];

    function getPool() {
      return questions
        .map((q, idx) => ({ ...q, idx }))
        .filter((q) => activeTopic === 'all' || q.topic === activeTopic);
    }

    function buildDeck(excludeIdx) {
      const pool = getPool().map((q) => q.idx).filter((idx) => idx !== excludeIdx);
      for (let i = pool.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      return pool;
    }

    function renderQuestion(idx) {
      const pool = getPool();
      const pos = Math.max(0, pool.findIndex((q) => q.idx === idx));
      const item = pool[pos] || pool[0];
      currentIndex = item.idx;
      questionOutput.textContent = item.text;
      if (countEl) {
        countEl.textContent = `${String(pos + 1).padStart(2, '0')} / ${String(pool.length).padStart(2, '0')}`;
      }
    }

    topicButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTopic = btn.dataset.topic || 'all';
        topicButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        const pool = getPool();
        renderQuestion(pool[0].idx);
        deck = buildDeck(currentIndex);
      });
    });

    questionButton.addEventListener('click', () => {
      if (deck.length === 0) {
        deck = buildDeck(currentIndex);
      }
      const nextIndex = deck.length ? deck.shift() : currentIndex;
      renderQuestion(nextIndex);
    });

    deck = buildDeck(0);
    renderQuestion(0);

    // Two-minute practice timer
    const timerDisplay = document.querySelector('#timer-display');
    const timerToggle = document.querySelector('#timer-toggle');
    const timerReset = document.querySelector('#timer-reset');
    const timerStatus = document.querySelector('#timer-status');
    if (timerDisplay && timerToggle && timerReset) {
      const DEFAULT_SECONDS = 120;
      let remaining = DEFAULT_SECONDS;
      let intervalId = null;

      function formatTime(sec) {
        const m = String(Math.floor(sec / 60)).padStart(2, '0');
        const s = String(sec % 60).padStart(2, '0');
        return `${m}:${s}`;
      }

      function renderTimer() {
        timerDisplay.textContent = formatTime(remaining);
        timerToggle.textContent = intervalId ? 'Pause' : (remaining < DEFAULT_SECONDS && remaining > 0 ? 'Resume' : 'Start timer');
        timerReset.disabled = remaining === DEFAULT_SECONDS && !intervalId;
      }

      function stopTimer() {
        if (intervalId) {
          window.clearInterval(intervalId);
          intervalId = null;
        }
      }

      timerToggle.addEventListener('click', () => {
        if (intervalId) {
          stopTimer();
          renderTimer();
          return;
        }
        if (remaining === 0) remaining = DEFAULT_SECONDS;
        if (timerStatus) timerStatus.textContent = '';
        intervalId = window.setInterval(() => {
          remaining -= 1;
          if (remaining <= 0) {
            remaining = 0;
            stopTimer();
            if (timerStatus) timerStatus.textContent = 'Two minutes reached — wrap up your Result.';
          }
          renderTimer();
        }, 1000);
        renderTimer();
      });

      timerReset.addEventListener('click', () => {
        stopTimer();
        remaining = DEFAULT_SECONDS;
        if (timerStatus) timerStatus.textContent = '';
        renderTimer();
      });

      renderTimer();
    }

    // STAR scratchpad
    const starNotes = document.querySelector('#star-scratchpad');
    const clearNotesBtn = document.querySelector('#clear-notes');
    if (starNotes && clearNotesBtn) {
      const savedNotes = readLocal('nextstep-interview-notes-v1', '');
      if (typeof savedNotes === 'string' && savedNotes) {
        starNotes.value = savedNotes.slice(0, 800);
      }
      clearNotesBtn.disabled = starNotes.value.trim().length === 0;

      starNotes.addEventListener('input', () => {
        const value = starNotes.value.slice(0, 800);
        clearNotesBtn.disabled = value.trim().length === 0;
        const ok = value ? writeLocal('nextstep-interview-notes-v1', value) : removeLocal('nextstep-interview-notes-v1');
        setStorageMessage('#notes-storage-message', !ok);
      });

      clearNotesBtn.addEventListener('click', () => {
        starNotes.value = '';
        clearNotesBtn.disabled = true;
        const ok = removeLocal('nextstep-interview-notes-v1');
        setStorageMessage('#notes-storage-message', !ok);
        starNotes.focus();
      });
    }
  }

  /* 4. Application Tracker */
  const form = document.querySelector('#tracker-form');
  const list = document.querySelector('#application-list');
  if (form && list) {
    const VALID_STATUSES = ['Interested', 'Applied', 'Interview', 'Done'];
    const filterButtons = [...document.querySelectorAll('#tracker-filters [data-filter]')];
    const copyAppsBtn = document.querySelector('#copy-applications');
    const clearDoneBtn = document.querySelector('#clear-done-applications');
    const trackerStatusEl = document.querySelector('#tracker-action-status');
    let activeFilter = 'All';

    function formatShortDate(date = new Date()) {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }

    const rawApplications = readLocal('nextstep-applications-v1', []);
    let applications = Array.isArray(rawApplications)
      ? rawApplications
          .filter((item) => item && typeof item === 'object' && typeof item.role === 'string' && item.role.trim())
          .map((item) => ({
            role: item.role.trim().slice(0, 70),
            note: typeof item.note === 'string' ? item.note.trim().slice(0, 80) : '',
            added: typeof item.added === 'string' ? item.added.trim().slice(0, 20) : '',
            status: VALID_STATUSES.includes(item.status) ? item.status : 'Interested'
          }))
      : [];

    function saveApplications() {
      const ok = writeLocal('nextstep-applications-v1', applications);
      setStorageMessage('#storage-message', !ok);
    }

    function updateFilterCounts() {
      const counts = { All: applications.length, Interested: 0, Applied: 0, Interview: 0, Done: 0 };
      applications.forEach((app) => {
        if (counts[app.status] !== undefined) counts[app.status] += 1;
      });
      filterButtons.forEach((btn) => {
        const key = btn.dataset.filter || 'All';
        btn.textContent = `${key} (${counts[key] ?? 0})`;
        const isActive = key === activeFilter;
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));
      });
      if (clearDoneBtn) clearDoneBtn.disabled = counts.Done === 0;
    }

    function saveAndRender() {
      saveApplications();
      renderApplications();
    }

    function renderApplications() {
      updateFilterCounts();
      list.replaceChildren();
      const visible = applications
        .map((application, index) => ({ application, index }))
        .filter(({ application }) => activeFilter === 'All' || application.status === activeFilter);

      if (copyAppsBtn) copyAppsBtn.disabled = visible.length === 0;

      if (visible.length === 0) {
        const empty = document.createElement('p');
        empty.className = 'empty-list';
        empty.textContent = applications.length === 0
          ? 'Your list is empty. Add an opportunity above.'
          : `No applications marked “${activeFilter}”.`;
        list.append(empty);
        return;
      }

      visible.forEach(({ application, index }) => {
        const row = document.createElement('div');
        row.className = 'application-row';

        const main = document.createElement('div');
        main.className = 'application-main';

        const name = document.createElement('span');
        name.className = 'application-name';
        name.textContent = application.role;
        main.append(name);

        if (application.note || application.added) {
          const meta = document.createElement('span');
          meta.className = 'application-meta';
          meta.textContent = [application.note, application.added].filter(Boolean).join(' · ');
          main.append(meta);
        }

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
          saveAndRender();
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

        row.append(main, select, remove);
        list.append(row);
      });
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.filter || 'All';
        renderApplications();
      });
    });

    if (copyAppsBtn) {
      copyAppsBtn.addEventListener('click', () => {
        const visible = applications.filter((app) => activeFilter === 'All' || app.status === activeFilter);
        if (!visible.length) return;
        const lines = visible.map((app) => {
          const extra = [app.note, app.added].filter(Boolean).join(' — ');
          return extra ? `- ${app.role} [${app.status}] (${extra})` : `- ${app.role} [${app.status}]`;
        });
        copyText(lines.join('\n'), trackerStatusEl, 'List copied');
      });
    }

    if (clearDoneBtn) {
      clearDoneBtn.addEventListener('click', () => {
        applications = applications.filter((app) => app.status !== 'Done');
        if (trackerStatusEl) {
          trackerStatusEl.textContent = 'Completed items cleared';
          window.setTimeout(() => {
            if (trackerStatusEl.textContent === 'Completed items cleared') trackerStatusEl.textContent = '';
          }, 2200);
        }
        saveAndRender();
      });
    }

    const roleInput = form.querySelector('#role-name');
    const noteInput = form.querySelector('#role-note');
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
      const note = noteInput ? noteInput.value.trim().slice(0, 80) : '';
      const status = VALID_STATUSES.includes(statusInput.value) ? statusInput.value : 'Interested';
      applications.unshift({ role, note, status, added: formatShortDate() });
      activeFilter = 'All';
      saveAndRender();
      form.reset();
      roleInput.focus();
    });

    renderApplications();
  }
})();
