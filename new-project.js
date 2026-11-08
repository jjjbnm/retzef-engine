(() => {
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];
  let step = 0;
  let type = new URLSearchParams(location.search).get('type') || 'game';
  let style = 'Modern dark';
  let savedProject = null;
  const projectId = new URLSearchParams(location.search).get('project');
  const labels = { game: 'Game', website: 'Website', app: 'App' };
  if (!labels[type]) type = 'game';
  const toast = (message) => { const el = $('#toast'); el.textContent = message; el.classList.add('show'); setTimeout(() => el.classList.remove('show'), 2600); };
  const updateType = () => { $$('[data-type]').forEach((button) => button.classList.toggle('selected', button.dataset.type === type)); $('#sum-type').textContent = labels[type]; };
  const updateSummary = () => {
    $('#sum-name').textContent = $('#project-name').value.trim() || 'Untitled project';
    $('#sum-desc').textContent = $('#project-idea').value.trim() || 'Your idea will appear here as you fill out the setup.';
    $('#sum-platform').textContent = $('#platform').value === 'Web' ? 'Web browser' : $('#platform').value;
    $('#sum-style').textContent = style;
    updateType();
  };
  const buildReview = () => {
    const rows = [['Type', labels[type]], ['Name', $('#project-name').value.trim() || 'Untitled project'], ['Idea', $('#project-idea').value.trim() || 'Not provided yet'], ['Audience', $('#audience').value.trim() || 'Not specified'], ['Platform', $('#platform').value], ['Scope', $('#scope').value], ['Style', style], ['Plan first', $('#plan-first').checked ? 'Yes' : 'No'], ['Basic tests', $('#tests').checked ? 'Yes' : 'No']];
    $('#review').replaceChildren();
    rows.forEach(([key, value]) => { const row = document.createElement('div'); row.className = 'review-row'; const k = document.createElement('span'); k.textContent = key; const v = document.createElement('strong'); v.textContent = value; row.append(k, v); $('#review').append(row); });
  };
  const go = (next) => {
    step = Math.max(0, Math.min(4, next));
    $$('[data-panel]').forEach((panel) => { panel.hidden = Number(panel.dataset.panel) !== step; });
    $$('[data-indicator]').forEach((el) => { const index = Number(el.dataset.indicator); el.classList.toggle('active', index === step); el.classList.toggle('done', index < step); el.querySelector('.num').textContent = index < step ? '✓' : String(index + 1).padStart(2, '0'); });
    $('#back').hidden = step === 0 || step === 4; $('#next').hidden = step === 4; $('#wizard-footer').hidden = step === 4;
    $('#foot-hint').textContent = step === 3 ? 'READY TO SAVE · CLOUD SYNC' : 'STEP ' + (step + 1) + ' OF 4 · NO PAYMENT NEEDED';
    if (step === 3) buildReview(); updateSummary();
  };
  const save = async () => {
    const name = $('#project-name').value.trim() || 'Untitled ' + labels[type].toLowerCase();
    $('#next').disabled = true;
    try {
      const metadata = { audience: $('#audience').value.trim(), platform: $('#platform').value, scope: $('#scope').value, style, planFirst: $('#plan-first').checked, includeTests: $('#tests').checked, briefVersion: 1, source: 'retzef-engine-project-wizard' };
      savedProject = await window.RetzefCloud.saveProject({ id: savedProject?.id, name, project_type: type, description: $('#project-idea').value.trim(), files: savedProject?.files || {}, metadata: { ...(savedProject?.metadata || {}), ...metadata } });
      const studioUrl = '/studio.html?project=' + encodeURIComponent(savedProject.id);
      const studioLink = $('#open-studio-link'); if (studioLink) studioLink.href = studioUrl;
      const successStudio = $('#open-studio-link-success'); if (successStudio) successStudio.href = studioUrl;
      $('#success-copy').textContent = '“' + savedProject.name + '” is saved in your Retzef cloud account. You can reopen it later from My Projects.';
      go(4);
    } catch (error) { toast(error.message || 'Could not save to the cloud. Please try again.'); }
    finally { $('#next').disabled = false; }
  };
  const loadExisting = async () => {
    if (!projectId) return;
    savedProject = await window.RetzefCloud.getProject(projectId);
    type = labels[savedProject.project_type] ? savedProject.project_type : 'app';
    $('#project-name').value = savedProject.name || '';
    $('#project-idea').value = savedProject.description || '';
    const meta = savedProject.metadata || {};
    $('#audience').value = meta.audience || '';
    if (meta.platform) $('#platform').value = meta.platform;
    if (meta.scope) $('#scope').value = meta.scope;
    if (meta.style) style = meta.style;
    if (typeof meta.planFirst === 'boolean') $('#plan-first').checked = meta.planFirst;
    if (typeof meta.includeTests === 'boolean') $('#tests').checked = meta.includeTests;
    $$('[data-style]').forEach((button) => button.classList.toggle('selected', button.dataset.style === style));
    document.title = 'Edit ' + savedProject.name + ' — Retzef Engine';
    toast('Project loaded from your cloud account.');
  };
  $$('[data-type]').forEach((button) => button.addEventListener('click', () => { type = button.dataset.type; updateType(); updateSummary(); }));
  $$('[data-style]').forEach((button) => button.addEventListener('click', () => { style = button.dataset.style; $$('[data-style]').forEach((item) => item.classList.toggle('selected', item === button)); updateSummary(); }));
  ['#project-name', '#project-idea', '#audience', '#platform', '#scope'].forEach((selector) => $(selector).addEventListener('input', updateSummary));
  $('#next').addEventListener('click', async () => {
    if (step === 1 && !$('#project-name').value.trim()) { $('#project-name').focus(); toast('Add a project name first.'); return; }
    if (step === 1 && !$('#project-idea').value.trim()) { $('#project-idea').focus(); toast('Add a short description of your idea first.'); return; }
    if (step === 3) { await save(); return; }
    go(step + 1);
  });
  $('#back').addEventListener('click', () => go(step - 1));
  $('#another').addEventListener('click', () => {
    savedProject = null; $('#project-name').value = ''; $('#project-idea').value = ''; $('#audience').value = '';
    type = 'game'; style = 'Modern dark';
    $$('[data-style]').forEach((button) => button.classList.toggle('selected', button.dataset.style === style));
    history.replaceState(null, '', '/new-project.html');
    const studioLink = $('#open-studio-link'); if (studioLink) studioLink.href = '/studio.html';
    const successStudio = $('#open-studio-link-success'); if (successStudio) successStudio.href = '/studio.html';
    go(0);
  });
  (async () => {
    try {
      const user = await window.RetzefCloud.requireUser(); if (!user) return;
      await loadExisting(); updateType(); updateSummary(); go(0);
    } catch (error) { toast(error.message || 'Could not load this project.'); }
  })();
})();