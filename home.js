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
    card.addEventListener('click', () => {
      try {
        const label = card.querySelector('h3')?.textContent || 'Project';
        const type = label === 'A website' ? 'Website' : label === 'An app' ? 'App' : 'Game';
        const list = JSON.parse(localStorage.getItem('retzef.recentProjects') || '[]');
        list.unshift({name:'Untitled ' + type.toLowerCase(), type, openedAt:new Date().toISOString()});
        localStorage.setItem('retzef.recentProjects', JSON.stringify(list.slice(0, 8)));
      } catch (_) {}
    });
  });
  if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
})();