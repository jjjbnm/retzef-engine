(() => {
  const name = localStorage.getItem('retzef.displayName') || 'Your profile';
  const avatar = name.trim().charAt(0).toUpperCase() || 'R';
  const nameNode = document.querySelector('#sidebar-name');
  const avatarNode = document.querySelector('#sidebar-avatar');
  if (nameNode) nameNode.textContent = name;
  if (avatarNode) avatarNode.textContent = avatar;
  const recent = document.querySelector('#recent-projects');
  try {
    const projects = JSON.parse(localStorage.getItem('retzef.recentProjects') || '[]');
    if (Array.isArray(projects) && projects.length) {
      recent.innerHTML = '';
      projects.slice(0, 4).forEach((project) => {
        const link = document.createElement('a');
        link.className = 'recent-item';
        link.href = '/studio.html';
        const icon = document.createElement('span');
        icon.className = 'recent-icon';
        icon.textContent = project.type === 'Website' ? '⌘' : project.type === 'App' ? '▦' : '◇';
        const copy = document.createElement('span');
        const title = document.createElement('strong');
        title.textContent = project.name || 'Untitled project';
        const meta = document.createElement('small');
        meta.textContent = (project.type || 'Project') + ' · Open in Studio';
        copy.append(title, meta);
        const arrow = document.createElement('b');
        arrow.textContent = '↗';
        link.append(icon, copy, arrow);
        recent.appendChild(link);
      });
    }
  } catch (_) {}
  document.querySelectorAll('.create-card').forEach((card) => {
    card.addEventListener('click', (event) => {
      event.preventDefault();
      const label = card.querySelector('h3')?.textContent || 'Project';
      const type = label === 'A website' ? 'website' : label === 'An app' ? 'app' : 'game';
      window.location.href = '/new-project.html?type=' + encodeURIComponent(type);
    });
  });
  document.querySelector('.primary-button')?.addEventListener('click', (event) => {
    event.preventDefault();
    window.location.href = '/new-project.html';
  });
  if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
})();
// Retzef AI Studio entry — additive navigation enhancement.
(() => {
  const sidebar = document.querySelector('.sidebar');
  if (sidebar && !sidebar.querySelector('a[href="/ai-studio.html"]')) {
    const settings = sidebar.querySelector('a[href="/settings.html"]');
    const link = document.createElement('a');
    link.className = 'side-link';
    link.href = '/ai-studio.html';
    link.innerHTML = '<span>✦</span> AI Studio <span class="side-arrow">↗</span>';
    if (settings) sidebar.insertBefore(link, settings); else sidebar.appendChild(link);
  }
  const grid = document.querySelector('.create-grid');
  if (grid && !grid.querySelector('[data-ai-studio-card]')) {
    const card = document.createElement('a');
    card.className = 'create-card ai-card';
    card.href = '/ai-studio.html';
    card.dataset.aiStudioCard = 'true';
    card.innerHTML = '<span class="card-icon">✦</span><span class="card-kicker">04 / INTELLIGENCE</span><h3>An AI assistant</h3><p>Design an assistant, define its personality, add knowledge, and test its setup.</p><span class="card-cta">Open AI Studio <b>↗</b></span><div class="card-art ai-art"><i></i><i></i><i></i></div>';
    grid.appendChild(card);
  }
})();
// Retzef AI Builder entry — additive navigation and home card.
(() => {
  const sidebar = document.querySelector('.sidebar');
  if (sidebar && !sidebar.querySelector('a[href="/ai-builder.html"]')) {
    const settings = sidebar.querySelector('a[href="/settings.html"]');
    const link = document.createElement('a');
    link.className = 'side-link';
    link.href = '/ai-builder.html';
    link.innerHTML = '<span>✧</span> AI Builder <span class="side-arrow">↗</span>';
    if (settings) sidebar.insertBefore(link, settings); else sidebar.appendChild(link);
  }
  const grid = document.querySelector('.create-grid');
  if (grid && !grid.querySelector('[data-ai-builder-card]')) {
    const card = document.createElement('a');
    card.className = 'create-card ai-card';
    card.href = '/ai-builder.html';
    card.dataset.aiBuilderCard = 'true';
    card.innerHTML = '<span class="card-icon">✧</span><span class="card-kicker">05 / AI CREATION</span><h3>Build an AI from an idea</h3><p>Describe what you want in plain language and generate an editable AI blueprint.</p><span class="card-cta">Open AI Builder <b>↗</b></span><div class="card-art ai-art"><i></i><i></i><i></i></div>';
    grid.appendChild(card);
  }
})();