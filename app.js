(() => {
  const data = window.PORTFOLIO;
  if (!data) return;

  const state = {
    activeId: null,
    projectIndex: 0,
    imageIndex: 0,
    heroHover: false,
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  function growthStage(i) {
    const stages = ['bloom', 'petals6', 'petals3', 'sprout2', 'seed'];
    const stage = stages[Math.min(i, stages.length - 1)];
    const center = 24;
    let discSize;
    let stemHeight;
    let petalSize;
    let angles;

    if (stage === 'seed') {
      discSize = 6;
      stemHeight = 2;
      petalSize = 0;
      angles = [];
    } else if (stage === 'sprout2') {
      discSize = 11;
      stemHeight = 8;
      petalSize = 9;
      angles = [-125, 55];
    } else if (stage === 'petals3') {
      discSize = 14;
      stemHeight = 12;
      petalSize = 10;
      angles = [-90, 30, 150];
    } else if (stage === 'petals6') {
      discSize = 17;
      stemHeight = 15;
      petalSize = 11;
      angles = Array.from({ length: 6 }, (_, k) => k * 60 - 90);
    } else {
      discSize = 21;
      stemHeight = 18;
      petalSize = 12;
      angles = Array.from({ length: 10 }, (_, k) => k * 36 - 90);
    }

    const radius = discSize / 2 + petalSize / 2 + 1;
    const petals = angles.map((a) => {
      const rad = (a * Math.PI) / 180;
      return {
        left: (center + radius * Math.cos(rad)).toFixed(1) + 'px',
        top: (center + radius * Math.sin(rad)).toFixed(1) + 'px',
        size: petalSize + 'px',
      };
    });

    return { discSize: discSize + 'px', stemHeight: stemHeight + 'px', petals };
  }

  function allItems() {
    return [...data.experiences, ...data.projects];
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function tagsHtml(tags, outline = false) {
    return (tags || [])
      .map((t) => `<span class="tag${outline ? ' outline' : ''}">${escapeHtml(t)}</span>`)
      .join('');
  }

  function renderFence() {
    const fence = $('#fence');
    if (!fence) return;
    fence.innerHTML = Array.from({ length: 220 }, (_, k) => {
      const h = k % 3 === 0 ? 30 : 24;
      return `<div class="fence-post" style="height:${h}px"></div>`;
    }).join('');
  }

  function renderHero() {
    const title = $('#hero-title');
    title.innerHTML = data.hero.lines
      .map((line, i) => {
        const cls = i === data.hero.accentIndex ? ' class="accent"' : '';
        return `<div${cls}>${escapeHtml(line)}</div>`;
      })
      .join('');

    $('#hero-name').textContent = data.name.toUpperCase();
    $('#hero-location').textContent = data.location;
    $('#hero-since').textContent = data.since;
    $('#hero-photo').src = data.portrait;
    $('#hero-photo').alt = data.name;
    $('#hero-bio').textContent = `"${data.hero.bio}"`;
  }

  function renderExperiences() {
    const list = $('#experience-list');
    const n = data.experiences.length;

    list.innerHTML = data.experiences
      .map((exp, i) => {
        const g = growthStage(i);
        const petals = g.petals
          .map(
            (p) =>
              `<div class="exp-petal" style="top:${p.top};left:${p.left};width:${p.size};height:${p.size}"></div>`
          )
          .join('');

        return `
          <div class="exp-row" data-id="${escapeHtml(exp.id)}" role="button" tabindex="0">
            <div class="exp-date">${escapeHtml(exp.date)}</div>
            <div class="exp-stem">
              <div class="exp-line${i === 0 ? ' is-hidden' : ''}"></div>
              <div class="exp-flower-wrap">
                <div class="exp-flower">
                  ${petals}
                  <div class="exp-disc" style="width:${g.discSize};height:${g.discSize}"></div>
                </div>
                <div class="exp-stem-bar" style="height:${g.stemHeight}"></div>
              </div>
              <div class="exp-line${i === n - 1 ? ' is-hidden' : ''}"></div>
            </div>
            <div class="exp-body">
              <div class="exp-role-row">
                <span class="exp-role">${escapeHtml(exp.role)}</span>
                ${exp.current ? '<span class="badge-current">CURRENT</span>' : ''}
              </div>
              <div class="exp-org">${escapeHtml(exp.org)}</div>
            </div>
            <div class="exp-arrow">→</div>
          </div>`;
      })
      .join('');
  }

  function renderUptime() {
    $('#uptime-body').textContent = data.uptime.body;
    $('#uptime-stats').innerHTML = data.uptime.stats
      .map(
        (s) => `
        <div>
          <div class="stat-value">${escapeHtml(s.value)}</div>
          <div class="stat-label">${escapeHtml(s.label)}</div>
        </div>`
      )
      .join('');

    const gh = $('#gh-chart');
    gh.src = `https://ghchart.rshah.org/e8611f/${encodeURIComponent(data.githubUser)}`;
    gh.alt = `GitHub contributions graph for ${data.githubUser}`;
    $('#gh-profile').href = data.github;
    $('#gh-profile').textContent = `@${data.githubUser} ↗`;
  }

  function renderProject() {
    const p = data.projects[state.projectIndex];
    if (!p) return;

    const media = $('#project-media');
    if (p.pitchEmbed) {
      media.innerHTML = `<iframe src="${escapeHtml(p.pitchEmbed)}" allow="fullscreen" allowfullscreen title="${escapeHtml(p.name)}"></iframe>`;
    } else {
      const images = p.images || [];
      const src = images[state.imageIndex % Math.max(images.length, 1)] || '';
      media.innerHTML = src
        ? `<img src="${escapeHtml(src)}" alt="${escapeHtml(p.name)}">`
        : '';
    }

    $('#project-date').textContent = p.date;
    $('#project-name').textContent = p.name;
    $('#project-role').textContent = p.role;
    $('#project-blurb').textContent = p.blurb;
    $('#project-tags').innerHTML = tagsHtml(p.tags);
    $('#project-explore').dataset.id = p.id;
  }

  function renderSkills() {
    $('#skills-list').innerHTML = tagsHtml(data.skills, true);
    $('#edu-school').textContent = data.education.school;
    $('#edu-degree').textContent = data.education.degree;
    $('#edu-meta').textContent = data.education.meta;
  }

  function renderFooter() {
    $('#footer-copy').textContent = `© ${new Date().getFullYear()} ${data.name}`;
    $('#footer-linkedin').href = data.linkedin;
    $('#footer-github').href = data.github;
    $('#footer-email').href = `mailto:${data.email}`;
  }

  function renderNav() {
    $('#nav-github').href = data.github;
    $('#nav-linkedin').href = data.linkedin;
  }

  function openModal(id) {
    const item = allItems().find((x) => x.id === id);
    if (!item) return;
    state.activeId = id;

    $('#modal-kicker').textContent = item.kicker;
    $('#modal-title').textContent = item.role;
    $('#modal-org').textContent = item.org;
    $('#modal-date').textContent = item.date;
    $('#modal-bullets').innerHTML = (item.bullets || [])
      .map((b) => `<li>${escapeHtml(b)}</li>`)
      .join('');
    $('#modal-tags').innerHTML = tagsHtml(item.tags);

    const backdrop = $('#modal');
    backdrop.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    state.activeId = null;
    $('#modal').hidden = true;
    document.body.style.overflow = '';
  }

  function setProjectIndex(i) {
    const n = data.projects.length;
    state.projectIndex = ((i % n) + n) % n;
    state.imageIndex = 0;
    renderProject();
  }

  function bindEvents() {
    const hero = $('#hero-photo-wrap');
    hero.addEventListener('mouseenter', () => {
      state.heroHover = true;
      hero.classList.add('is-hovered');
    });
    hero.addEventListener('mouseleave', () => {
      state.heroHover = false;
      hero.classList.remove('is-hovered');
    });
    hero.addEventListener('click', () => {
      if (window.matchMedia('(hover: none)').matches) {
        state.heroHover = !state.heroHover;
        hero.classList.toggle('is-hovered', state.heroHover);
      }
    });

    $('#experience-list').addEventListener('click', (e) => {
      const row = e.target.closest('[data-id]');
      if (row) openModal(row.dataset.id);
    });
    $('#experience-list').addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const row = e.target.closest('[data-id]');
      if (!row) return;
      e.preventDefault();
      openModal(row.dataset.id);
    });

    $('#project-explore').addEventListener('click', () => {
      openModal($('#project-explore').dataset.id);
    });
    $('#project-prev').addEventListener('click', () => setProjectIndex(state.projectIndex - 1));
    $('#project-next').addEventListener('click', () => setProjectIndex(state.projectIndex + 1));

    $('#modal').addEventListener('click', (e) => {
      if (e.target.id === 'modal') closeModal();
    });
    $('#modal-close').addEventListener('click', closeModal);
    $('#modal-panel').addEventListener('click', (e) => e.stopPropagation());

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && state.activeId) closeModal();
    });
  }

  function startImageRotation() {
    setInterval(() => {
      const p = data.projects[state.projectIndex];
      const images = (p && p.images) || [];
      if (images.length > 1 && !p.pitchEmbed) {
        state.imageIndex = (state.imageIndex + 1) % images.length;
        renderProject();
      }
    }, 5000);
  }

  renderNav();
  renderHero();
  renderFence();
  renderExperiences();
  renderUptime();
  renderProject();
  renderSkills();
  renderFooter();
  bindEvents();
  startImageRotation();
})();
