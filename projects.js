(() => {
  const list = document.getElementById('project-list');
  const escapeDate = (value) => { const date = new Date(value); return Number.isNaN(date.getTime()) ? 'Saved project' : 'Updated ' + date.toLocaleString(); };
  const showError = (message) => { list.replaceChildren(); const box = document.createElement('div'); box.className = 'error'; box.textContent = message; list.appendChild(box); };
  const migrateLocalProjects = async () => {
    const migrate = async (sourceKey, doneKey, mapper) => {
      let source = []; let done = [];
      try { source = JSON.parse(localStorage.getItem(sourceKey) || '[]'); } catch (_) {}
      try { done = JSON.parse(localStorage.getItem(doneKey) || '[]'); } catch (_) {}
      if (!Array.isArray(source) || !Array.isArray(done)) return;
      for (const item of source) {
        const localId = String(item.id || item.name || '');
        if (!localId || done.includes(localId)) continue;
        const payload = mapper(item);
        await window.RetzefCloud.saveProject(payload);
        done.push(localId);
        localStorage.setItem(doneKey, JSON.stringify(done));
      }
    };
    await migrate('retzef.projectBriefs', 'retzef.cloudMigratedBriefIds.v1', (item) => ({
      name: item.name, project_type: item.type === 'Website' ? 'website' : item.type === 'App' ? 'app' : 'game',
      description: item.idea || '', files: {},
      metadata: { audience: item.audience || '', platform: item.platform || '', scope: item.scope || '', style: item.style || '', planFirst: !!item.planFirst, includeTests: !!item.includeTests, migratedFromLocal: true, originalLocalId: item.id || null }
    }));
    await migrate('retzef.ai.assistants.v1', 'retzef.cloudMigratedAiIds.v1', (item) => ({
      name: item.name || 'Retzef AI assistant', project_type: 'ai',
      description: item.description || item.sourceIdea || '', files: { 'assistant.json': JSON.stringify(item) },
      metadata: { kind: 'ai-assistant', blueprint: item, migratedFromLocal: true, originalLocalId: item.id || null }
    }));
  };
  const render = (projects) => {
    list.replaceChildren();
    if (!projects.length) {
      const empty = document.createElement('div'); empty.className = 'empty';
      const strong = document.createElement('strong'); strong.textContent = 'No cloud projects yet';
      const p = document.createElement('p'); p.textContent = 'Create your first project. It will be saved to your account, not just this browser.';
      const link = document.createElement('a'); link.className = 'btn primary'; link.href = '/new-project.html'; link.textContent = 'Create a project';
      empty.append(strong, p, link); list.appendChild(empty); return;
    }
    projects.forEach((project) => {
      const card = document.createElement('article'); card.className = 'project';
      const icon = document.createElement('span'); icon.className = 'icon'; icon.textContent = project.project_type === 'ai' ? '✦' : project.project_type === 'website' ? '⌘' : project.project_type === 'app' ? '▦' : '◇';
      const copy = document.createElement('span'); copy.className = 'copy';
      const name = document.createElement('strong'); name.textContent = project.name || 'Untitled project';
      const meta = document.createElement('small'); meta.textContent = (project.project_type || 'Project') + ' · ' + escapeDate(project.updated_at);
      copy.append(name, meta);
      const open = document.createElement('button'); open.className = 'primary'; open.textContent = 'Open project';
      open.addEventListener('click', () => { location.href = project.project_type === 'ai' ? '/ai-builder.html?project=' + encodeURIComponent(project.id) : '/new-project.html?project=' + encodeURIComponent(project.id); });
      card.append(icon, copy, open); list.appendChild(card);
    });
  };
  (async () => {
    try {
      const user = await window.RetzefCloud.requireUser();
      if (!user) return;
      await migrateLocalProjects();
      const projects = await window.RetzefCloud.listProjects();
      render(projects);
    } catch (error) { showError(error.message || 'Could not load your projects.'); }
  })();
  document.getElementById('signout').addEventListener('click', async () => {
    await window.RetzefCloud.signOut();
    location.replace('/auth.html');
  });
})();