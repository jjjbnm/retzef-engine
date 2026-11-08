(() => {
  const toast = document.querySelector('#studio-toast');
  const drawer = document.querySelector('#model-drawer');
  const modelList = document.querySelector('#model-list');
  let toastTimer;
  let catalog = [];
  const showToast = (message) => { toast.textContent = message; toast.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 2600); };
  const modes = { game:{title:'World 01',scene:'Starter Island',tag:'GAME WORLD / 01'}, web:{title:'New website',scene:'Home page',tag:'RETZEF WEB / 01'}, app:{title:'New app',scene:'Dashboard',tag:'APP FLOW / 01'} };
  const requestedDefaultModel = { id:'claude-sonnet-5.5', displayName:'Claude.ai Sonnet 5.5', provider:'Anthropic', tier:'Requested default', description:'Requested as the default AI Builder model. Waiting for this model to appear in the live catalog.' };
  const requestedAlternativeModels = [{ id:'claude-haiku-5.5', displayName:'Haiku 5.5', provider:'Anthropic', tier:'Requested option', description:'Fast Claude option requested for switching in the AI Builder.' }];
  const requestedModels = [requestedDefaultModel, ...requestedAlternativeModels];
  let activeModel = requestedDefaultModel;
  const setActiveModel = (model) => { activeModel = model; document.querySelector('#active-model-name').textContent = model.displayName; document.querySelector('#active-model-id').textContent = model.id + (requestedModels.some((item) => item.id === model.id) ? ' · requested' : ''); };
  setActiveModel(requestedDefaultModel);
  document.querySelectorAll('[data-ribbon-tab]').forEach((tab) => tab.addEventListener('click', () => { document.querySelectorAll('[data-ribbon-tab]').forEach((x) => x.classList.toggle('active', x === tab)); showToast(`${tab.textContent} tools selected.`); }));
  document.querySelectorAll('[data-ribbon-action]').forEach((button) => button.addEventListener('click', () => { const action = button.dataset.ribbonAction; document.querySelectorAll('[data-ribbon-action]').forEach((x) => x.classList.toggle('active', x === button)); if (action === 'script') openScriptWorkspace(); else if (action === 'part') showToast('Part tool ready — choose Cube or Sphere from Toolbox.'); else if (action === 'asset') showToast('Asset tool ready — choose an item from Toolbox.'); else showToast(`${button.querySelector('small').textContent} tool activated.`); }));
  document.querySelectorAll('[data-viewport-tool]').forEach((button) => button.addEventListener('click', () => { document.querySelectorAll('[data-viewport-tool]').forEach((x) => x.classList.toggle('active', x === button)); showToast(`${button.dataset.viewportTool} tool activated in the viewport.`); }));
  document.querySelectorAll('[data-project-action]').forEach((button) => button.addEventListener('click', () => showToast(button.dataset.projectAction === 'history' ? 'Version history is ready for this project.' : 'Project settings are ready.')));
  document.querySelectorAll('[data-scene]').forEach((scene) => scene.addEventListener('click', () => { document.querySelectorAll('[data-scene]').forEach((x) => x.classList.toggle('active', x === scene)); document.querySelector('#scene-name').textContent = scene.dataset.scene; showToast(`${scene.dataset.scene} scene selected.`); }));
  document.querySelectorAll('.inspector-tabs button').forEach((tab) => tab.addEventListener('click', () => { document.querySelectorAll('.inspector-tabs button').forEach((x) => x.classList.toggle('active', x === tab)); showToast(`${tab.textContent} inspector opened.`); }));
  document.querySelectorAll('.console-tabs button').forEach((tab) => tab.addEventListener('click', () => { document.querySelectorAll('.console-tabs button').forEach((x) => x.classList.toggle('active', x === tab)); consoleOutput.textContent = `${tab.textContent.replace(/\s+0$/, '')} panel selected.`; }));
  document.querySelectorAll('[data-mode]').forEach((tab) => tab.addEventListener('click', () => { document.querySelectorAll('[data-mode]').forEach((x) => x.classList.toggle('active', x===tab)); const m=modes[tab.dataset.mode]; document.querySelector('#project-title').innerHTML=`${m.title} <span>·</span> ${m.scene}`; document.querySelector('#scene-name').textContent=m.scene; showToast(`${tab.textContent} workspace loaded into the canvas.`); }));
  document.querySelectorAll('[data-device]').forEach((device) => device.addEventListener('click', () => { document.querySelectorAll('[data-device]').forEach((x) => x.classList.toggle('active', x===device)); document.querySelector('#viewport').dataset.view=device.dataset.device; showToast(`${device.textContent} view enabled.`); }));
  document.querySelectorAll('[data-layer]').forEach((layer) => layer.addEventListener('click', () => { document.querySelectorAll('[data-layer]').forEach((x) => x.classList.toggle('selected',x===layer)); const name=layer.textContent.trim().replace('⌄',''); document.querySelector('#object-title').textContent=name; document.querySelector('.selected-world')?.classList.remove('is-hidden'); document.querySelector('#selection-status').textContent=`Selected: ${name}`; showToast(`${name} selected in Hierarchy.`); }));
  document.querySelectorAll('[data-asset]').forEach((asset) => asset.addEventListener('click', () => {
    const hierarchy = document.querySelectorAll('.side-section')[1];
    const item = document.createElement('button'); item.className = 'layer indent'; item.dataset.layer = asset.dataset.asset; item.innerHTML = `<span>＋</span> ${asset.dataset.asset} <small>NEW</small>`;
    hierarchy.appendChild(item); item.addEventListener('click', () => { document.querySelectorAll('[data-layer]').forEach((x) => x.classList.toggle('selected', x === item)); document.querySelector('#object-title').textContent = asset.dataset.asset; document.querySelector('#selection-status').textContent = `Selected: ${asset.dataset.asset}`; showToast(`${asset.dataset.asset} selected in Hierarchy.`); });
    document.querySelector('#object-title').textContent = asset.dataset.asset; document.querySelector('#selection-status').textContent = `Added: ${asset.dataset.asset}`; showToast(`${asset.dataset.asset} added to the scene and Hierarchy.`);
  }));
  document.querySelector('[data-add]').addEventListener('click', () => {
    const hierarchy = document.querySelectorAll('.side-section')[1]; const count = hierarchy.querySelectorAll('[data-layer]').length + 1;
    const item = document.createElement('button'); item.className = 'layer indent'; item.dataset.layer = `Part ${count}`; item.innerHTML = `<span>▰</span> Part ${count} <small>NEW</small>`; hierarchy.appendChild(item);
    item.click(); showToast(`Part ${count} created in Explorer.`);
  });
  document.querySelector('.delete-button').addEventListener('click', () => { const selected = document.querySelector('.selected-world'); if (selected) { selected.classList.toggle('is-hidden'); showToast(selected.classList.contains('is-hidden') ? 'Selected object hidden from the scene.' : 'Selected object restored to the scene.'); } });
  document.querySelector('[data-template]').addEventListener('click', () => {
    const scenes = document.querySelector('.side-section'); const item = document.createElement('button'); item.className = 'scene-item'; item.dataset.scene = `Scene ${scenes.querySelectorAll('[data-scene]').length + 1}`; item.innerHTML = '<span class="scene-icon">◇</span>' + item.dataset.scene; scenes.appendChild(item); item.addEventListener('click', () => { document.querySelectorAll('[data-scene]').forEach((x) => x.classList.toggle('active', x === item)); document.querySelector('#scene-name').textContent = item.dataset.scene; showToast(`${item.dataset.scene} scene selected.`); }); item.click(); showToast('New scene template created.');
  });
  document.querySelector('[data-play]').addEventListener('click', (event) => { const active=event.currentTarget.classList.toggle('playing'); event.currentTarget.textContent=active?'■ Stop':'▶ Play'; showToast(active?'Play mode enabled — the world is running.':'Play mode stopped.'); });
  document.querySelector('[data-publish]').addEventListener('click', (event) => { const button = event.currentTarget; button.classList.toggle('published'); button.textContent = button.classList.contains('published') ? 'Published' : 'Publish'; showToast(button.classList.contains('published') ? 'Project published to the local preview state.' : 'Publish state reset.'); });
  document.querySelector('.panel-more').addEventListener('click', () => { document.querySelector('.right-panel').classList.toggle('compact'); showToast('Inspector panel layout toggled.'); });
  document.querySelector('.viewport-right .tool').addEventListener('click', () => { document.querySelector('#viewport').classList.toggle('grid-hidden'); showToast(document.querySelector('#viewport').classList.contains('grid-hidden') ? 'Grid hidden.' : 'Grid visible.'); });
  document.querySelector('.avatar').addEventListener('click', () => showToast('retzef engine workspace account menu opened.'));
  const renderModels = (filter='all') => { modelList.innerHTML=''; requestedModels.filter((model) => filter === 'all' || filter === 'Anthropic').forEach((model) => { const pending = document.createElement('button'); pending.className='model-card requested-model'; pending.innerHTML=`<div class="model-card-top"><span class="ai-spark">✦</span><div><strong>${model.displayName}</strong><small>${model.id}</small></div><span class="provider-badge">Requested</span></div><span class="model-tier">${model.tier} · pending catalog</span><p>${model.description}</p>`; pending.addEventListener('click', () => { setActiveModel(model); drawer.hidden=true; showToast(`${model.displayName} selected for AI Builder.`); }); modelList.appendChild(pending); }); catalog.filter(m=>filter==='all'||m.provider===filter).forEach((model) => { const card=document.createElement('button'); card.className='model-card'; card.dataset.model=model.id; card.innerHTML=`<div class="model-card-top"><span class="ai-spark">✦</span><div><strong>${model.displayName}</strong><small>${model.id}</small></div><span class="provider-badge">${model.provider}</span></div><span class="model-tier">${model.tier}</span><p>${model.description}</p>`; card.addEventListener('click',()=>{ document.querySelector('#active-model-name').textContent=model.displayName; document.querySelector('#active-model-id').textContent=model.id; drawer.hidden=true; setActiveModel(model); showToast(`${model.displayName} selected for AI Builder.`); }); modelList.appendChild(card); }); };
  const openModels = () => { drawer.hidden=false; if(catalog.length) renderModels(); };
  document.querySelector('[data-open-models]').addEventListener('click', openModels);
  document.querySelector('[data-close-models]').addEventListener('click',()=>{drawer.hidden=true;});
  drawer.addEventListener('click',(e)=>{if(e.target===drawer) drawer.hidden=true;});
  document.querySelectorAll('[data-filter]').forEach((filter)=>filter.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(x=>x.classList.toggle('active',x===filter)); renderModels(filter.dataset.filter);}));
  document.querySelector('[data-generate]').addEventListener('click',()=>{const prompt=document.querySelector('#ai-prompt').value.trim(); const effort=document.querySelector('#effort-select').value; showToast(!prompt ? 'Write a short description of what to build.' : requestedModels.some((model) => model.id === activeModel.id) ? `${activeModel.displayName} is selected, but is not available in the live catalog yet.` : `AI Builder is analyzing the scene with ${effort} effort using ${activeModel.displayName}.`);});
  fetch('/model-catalog.json').then((r)=>r.json()).then((data)=>{catalog=data.models||[]; document.querySelector('#catalog-status').textContent=`${catalog.length} verified models · ${data.verifiedAt} · Claude requests pending`;  renderModels();}).catch(()=>{document.querySelector('#catalog-status').textContent='Unable to load live catalog';});
  const scriptWorkspace = document.querySelector('#script-workspace');
  const codeEditor = document.querySelector('#code-editor');
  const lineNumbers = document.querySelector('#line-numbers');
  const languageSelect = document.querySelector('#language-select');
  const scriptType = document.querySelector('#script-type');
  const languageStatus = document.querySelector('#language-status');
  const codeBreadcrumb = document.querySelector('#code-breadcrumb');
  const consoleOutput = document.querySelector('#console-output');
  const codeSize = document.querySelector('#code-size');
  const MAX_CODE_BYTES = 10 * 1024 * 1024;
  const templates = {
    html: '<!doctype html>\n<html lang="he">\n  <body>\n    <h1>Retzef World</h1>\n  </body>\n</html>',
    css: 'body {\n  margin: 0;\n  background: #101a2d;\n  color: #f5f2eb;\n}',
    javascript: "const world = workspace.get('World');\n\nfunction onSpawn(player) {\n  player.position = world.spawnPoint;\n  console.log('Player joined Retzef World');\n}\n\nworld.on('playerSpawn', onSpawn);",
    python: "from retzef import workspace\n\nworld = workspace.get('World')\n\ndef on_spawn(player):\n    player.position = world.spawn_point\n    print('Player joined Retzef World')\n\nworld.on('player_spawn', on_spawn)",
    typescript: "type Player = { position: Vector3 };\n\nconst world = workspace.get<World>('World');\nconst onSpawn = (player: Player): void => {\n  player.position = world.spawnPoint;\n};\n\nworld.on('playerSpawn', onSpawn);",
    nodejs: "import { workspace } from '@retzef/engine';\n\nconst world = workspace.get('World');\nworld.on('playerSpawn', (player) => {\n  player.position = world.spawnPoint;\n});",
    java: 'public final class MainScript {\n  public static void onSpawn(Player player) {\n    player.setPosition(World.spawnPoint());\n  }\n}',
    c: '#include <retzef/world.h>\n\nvoid on_spawn(Player* player) {\n  player_set_position(player, world_spawn_point());\n}',
    cpp: '#include <retzef/engine.hpp>\n\nvoid onSpawn(Player& player) {\n  player.position(world.spawnPoint());\n}',
    csharp: 'using Retzef.Engine;\n\npublic class MainScript : Script {\n  public void OnSpawn(Player player) {\n    player.Position = World.SpawnPoint;\n  }\n}',
    rust: 'use retzef::prelude::*;\n\nfn on_spawn(player: &mut Player) {\n    player.position = world::spawn_point();\n}',
    php: '<?php\n$world = workspace(\'World\');\n$world->on(\'playerSpawn\', function ($player) {\n  $player->position = $world->spawnPoint;\n});',
    ruby: "world = Workspace.get('World')\nworld.on(:player_spawn) do |player|\n  player.position = world.spawn_point\nend",
    swift: 'import RetzefKit\n\nlet world = Workspace.get("World")\nworld.onPlayerSpawn { player in\n    player.position = world.spawnPoint\n}',
    kotlin: 'val world = workspace.get<World>("World")\nworld.on("playerSpawn") { player ->\n    player.position = world.spawnPoint\n}',
    go: 'package main\n\nimport "retzef/engine"\n\nfunc onSpawn(player *engine.Player) {\n  player.Position = engine.World.SpawnPoint\n}',
    dart: "import 'package:retzef/engine.dart';\n\nvoid main() {\n  final world = Workspace.get('World');\n  world.on('playerSpawn', (player) => player.position = world.spawnPoint);\n}",
    lua: "local world = workspace:get('World')\n\nworld:on('playerSpawn', function(player)\n  player.position = world.spawnPoint\nend)",
    gdscript: 'extends WorldScript\n\nfunc _on_player_spawn(player: Player) -> void:\n    player.position = world.spawn_point\n    print("Player joined Retzef World")',
    sql: "SELECT player_id, spawn_point\nFROM world_players\nWHERE world_id = 'WORLD_01';",
    assembly: '; Retzef Runtime / x86_64\nsection .text\non_spawn:\n    mov rax, [world_spawn_point]\n    ret',
    npm: '{\n  "name": "retzef-world",\n  "scripts": {\n    "dev": "retzef dev",\n    "build": "retzef build"\n  }\n}',
    api: 'POST /v1/worlds/WORLD_01/scripts/run\nContent-Type: application/json\n\n{\n  "script": "MainScript",\n  "runtime": "retzef"\n}',
    luau: "local Players = game:GetService('Players')\nlocal spawnPoint = workspace.SpawnPoint\n\nPlayers.PlayerAdded:Connect(function(player)\n  player.CharacterAdded:Connect(function(character)\n    character:PivotTo(spawnPoint.CFrame)\n  end)\nend)"
  };
  const byteLength = (value) => new TextEncoder().encode(value).length;
  const formatBytes = (bytes) => bytes < 1024 ? `${bytes} B` : bytes < 1024 * 1024 ? `${(bytes / 1024).toFixed(1)} KB` : `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  const truncateToBytes = (value, limit) => { if (byteLength(value) <= limit) return value; let low = 0; let high = value.length; while (low < high) { const mid = Math.ceil((low + high) / 2); if (byteLength(value.slice(0, mid)) <= limit) low = mid; else high = mid - 1; } return value.slice(0, low); };
  const updateCodeSize = () => { if (!codeEditor || !codeSize) return; const bytes = byteLength(codeEditor.value); codeSize.textContent = `${formatBytes(bytes)} / 10 MB`; codeSize.classList.toggle('limit-warning', bytes > MAX_CODE_BYTES * 0.9); };
  const updateLineNumbers = () => { if (!lineNumbers || !codeEditor) return; const count = codeEditor.value.split('\n').length; lineNumbers.textContent = Array.from({length: count}, (_, index) => index + 1).join('\n'); updateCodeSize(); };
  const enforceCodeLimit = (announce = false) => { if (!codeEditor) return; const bytes = byteLength(codeEditor.value); if (bytes <= MAX_CODE_BYTES) { updateCodeSize(); return; } codeEditor.value = truncateToBytes(codeEditor.value, MAX_CODE_BYTES); updateLineNumbers(); if (announce) showToast('Code was limited to 10 MB. The beginning of your code was preserved.'); };
  const updateScriptMeta = () => { if (!languageSelect) return; const label = languageSelect.options[languageSelect.selectedIndex].text; languageStatus.textContent = `${label} · ${scriptType.value}`; codeBreadcrumb.textContent = `World 01 / MainScript.${languageSelect.value === 'javascript' ? 'js' : languageSelect.value}`; updateLineNumbers(); };
  const openScriptWorkspace = () => { scriptWorkspace.hidden = false; updateLineNumbers(); codeEditor.focus(); };
  document.querySelectorAll('[data-open-scripts]').forEach((item) => item.addEventListener('click', openScriptWorkspace));
  document.querySelector('[data-close-scripts]').addEventListener('click', () => { scriptWorkspace.hidden = true; });
  languageSelect.addEventListener('change', () => { codeEditor.value = templates[languageSelect.value] || `// ${languageSelect.options[languageSelect.selectedIndex].text} script\n\n// Start building your Retzef world here`; updateScriptMeta(); scheduleCloudSave(); showToast(`${languageSelect.options[languageSelect.selectedIndex].text} loaded into the editor.`); });
  scriptType.addEventListener('change', () => { document.querySelector('#script-type-label').textContent = scriptType.value; updateScriptMeta(); scheduleCloudSave(); showToast(`${scriptType.value} selected.`); });
  codeEditor.addEventListener('input', () => { enforceCodeLimit(false); updateLineNumbers(); scheduleCloudSave(); });
  codeEditor.addEventListener('paste', (event) => {
    const pasted = event.clipboardData?.getData('text') || '';
    const start = codeEditor.selectionStart; const end = codeEditor.selectionEnd;
    const current = codeEditor.value.slice(0, start) + codeEditor.value.slice(end);
    const remaining = MAX_CODE_BYTES - byteLength(current);
    if (byteLength(pasted) > remaining) {
      event.preventDefault();
      codeEditor.setRangeText(truncateToBytes(pasted, Math.max(0, remaining)), start, end, 'end');
      enforceCodeLimit(true); updateLineNumbers();
    }
  });
  document.querySelector('[data-script-run]').addEventListener('click', () => { updateLineNumbers(); consoleOutput.textContent = `Run prepared · ${languageSelect.options[languageSelect.selectedIndex].text} · no errors`; showToast('Script ready to run in retzef engine Runtime.'); });
  document.querySelector('[data-script-save]').addEventListener('click', async () => { if (cloudProject) { try { await saveCloudProject(); consoleOutput.textContent = 'Saved to Retzef Cloud · MainScript'; showToast('Project saved to your cloud account.'); } catch (error) { consoleOutput.textContent = 'Cloud save failed: ' + error.message; showToast('Cloud save failed. Check your connection.'); } } else { consoleOutput.textContent = 'No cloud project selected'; showToast('Open a project from My Projects to enable cloud saving.'); } });
  document.querySelector('[data-new-script]').addEventListener('click', () => showToast('New script added to Explorer.'));
  document.querySelector('[data-script-ai]').addEventListener('click', () => showToast('Script AI is ready to explain or improve the selected code.'));
  document.addEventListener('keydown', (event) => { if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 's' && !scriptWorkspace.hidden) { event.preventDefault(); document.querySelector('[data-script-save]').click(); } });

  const cloudProjectId = new URLSearchParams(location.search).get('project');
  let cloudProject = null;
  let cloudSaveTimer = null;
  const currentCloudFile = () => (codeBreadcrumb.textContent.split('/').pop() || 'MainScript.js').trim();
  const saveCloudProject = async () => {
    if (!cloudProject || !window.RetzefCloud?.ready) return;
    const files = { ...(cloudProject.files || {}), [currentCloudFile()]: codeEditor.value };
    cloudProject = await window.RetzefCloud.saveProject({
      id: cloudProject.id, name: cloudProject.name, project_type: cloudProject.project_type,
      description: cloudProject.description, files,
      metadata: { ...(cloudProject.metadata || {}), activeFile: currentCloudFile(), editorLanguage: languageSelect.value, scriptType: scriptType.value }
    });
  };
  const scheduleCloudSave = () => {
    if (!cloudProject) return;
    clearTimeout(cloudSaveTimer);
    cloudSaveTimer = setTimeout(() => saveCloudProject().then(() => {
      const status = document.querySelector('#selection-status');
      if (status) status.textContent = 'Saved to cloud · ' + currentCloudFile();
    }).catch((error) => showToast('Cloud auto-save failed: ' + error.message)), 900);
  };
  const loadCloudProject = async () => {
    if (!cloudProjectId || !window.RetzefCloud?.ready) return;
    const user = await window.RetzefCloud.getUser();
    if (!user) { location.replace('/auth.html?next=' + encodeURIComponent(location.pathname + location.search)); return; }
    try {
      cloudProject = await window.RetzefCloud.getProject(cloudProjectId);
      const title = document.querySelector('#project-title');
      if (title) title.textContent = cloudProject.name;
      document.title = cloudProject.name + ' — Retzef Studio';
      const savedMeta = cloudProject.metadata || {};
      if (savedMeta.editorLanguage && [...languageSelect.options].some((option) => option.value === savedMeta.editorLanguage)) languageSelect.value = savedMeta.editorLanguage;
      if (savedMeta.scriptType && [...scriptType.options].some((option) => option.value === savedMeta.scriptType)) scriptType.value = savedMeta.scriptType;
      updateScriptMeta();
      const activeFile = savedMeta.activeFile || currentCloudFile();
      if (cloudProject.files && cloudProject.files[activeFile]) {
        codeEditor.value = cloudProject.files[activeFile];
        updateLineNumbers();
      }
      const status = document.querySelector('#selection-status');
      if (status) status.textContent = 'Cloud project loaded · ' + cloudProject.name;
      showToast('Project loaded from Retzef Cloud.');
    } catch (error) { showToast('Could not load cloud project: ' + error.message); }
  };

  updateLineNumbers();
  loadCloudProject();
  if (location.hash === '#scripts' || new URLSearchParams(location.search).get('scripts') === '1') openScriptWorkspace();
  if ('serviceWorker' in navigator) window.addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(()=>{}));
})();
