(() => {
  'use strict';

  const STORAGE_KEY = 'retzef.ai.assistants.v1';
  let draft = null;

  const byId = (id) => document.getElementById(id);
  const setStatus = (message, isError = false) => {
    const status = byId('status');
    if (!status) return;
    status.textContent = message;
    status.classList.toggle('error', isError);
  };

  function buildBlueprint(idea) {
    const lower = idea.toLowerCase();
    const isHebrew = /[\u0590-\u05FF]/.test(idea);
    let type = 'General assistant';
    let name = 'Retzef Assistant';

    if (/roblox|game|gaming|משחק|רובלוקס|גיימינג/.test(lower)) {
      type = 'Game helper';
      name = 'Game Helper AI';
    } else if (/code|coding|program|javascript|python|html|css|קוד|תכנות|תכנותים/.test(lower)) {
      type = 'Programming';
      name = 'Code Helper AI';
    } else if (/study|school|learn|homework|לימוד|לימודים|בית ספר|שיעורי בית/.test(lower)) {
      type = 'Learning & study';
      name = 'Study Buddy AI';
    } else if (/write|story|creative|כתיבה|סיפור|יצירה/.test(lower)) {
      type = 'Creative writing';
      name = 'Creative AI';
    } else if (/support|customer|help desk|תמיכה|שירות לקוחות/.test(lower)) {
      type = 'Customer support';
      name = 'Support Assistant';
    }

    const short = idea.trim().replace(/\s+/g, ' ');
    const description = short.length > 125 ? short.slice(0, 122) + '...' : short;
    const personality = isHebrew
      ? 'ידידותי, סבלני, ברור ומעודד. מתאים את ההסברים לרמת המשתמש.'
      : 'Friendly, patient, clear, and encouraging. Adapts explanations to the user.';
    const instructions = isHebrew
      ? 'אתה ' + name + '. המטרה שלך: ' + short + '\n\nהנחיות:\n- התמקד בבקשת המשתמש ובמטרה של העוזר.\n- הסבר שלבים בצורה ברורה ומסודרת.\n- אל תמציא עובדות; ציין כשאינך בטוח.\n- שאל שאלת הבהרה כשחסר מידע חשוב.\n- שמור על תשובות בטוחות ומתאימות לגיל.'
      : 'You are ' + name + '. Your purpose: ' + short + '\n\nGuidelines:\n- Stay focused on the user request and the assistant purpose.\n- Explain steps clearly and organize complex tasks.\n- Do not invent facts; say when something is uncertain.\n- Ask for clarification when essential information is missing.\n- Keep responses safe and age-appropriate.';

    return {
      id: (globalThis.crypto && crypto.randomUUID) ? crypto.randomUUID() : String(Date.now()),
      name,
      description,
      type,
      language: isHebrew ? 'Hebrew' : 'English',
      personality,
      instructions,
      model: 'not-connected',
      memory: false,
      web: false,
      images: false,
      visibility: 'private',
      knowledge: [],
      sourceIdea: idea,
      updatedAt: new Date().toISOString()
    };
  }

  function fill(data) {
    byId('name').value = data.name;
    byId('description').value = data.description;
    byId('type').value = data.type;
    byId('language').value = data.language;
    byId('personality').value = data.personality;
    byId('instructions').value = data.instructions;
    byId('source').value = data.sourceIdea || '';
    byId('result').hidden = false;
    setStatus('Blueprint created. You can edit the fields before saving.');
  }

  function currentDraft() {
    return {
      ...draft,
      name: byId('name').value.trim(),
      description: byId('description').value.trim(),
      type: byId('type').value,
      language: byId('language').value,
      personality: byId('personality').value.trim(),
      instructions: byId('instructions').value.trim(),
      updatedAt: new Date().toISOString()
    };
  }

  function readSaved() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      return [];
    }
  }

  function init() {
    const idea = byId('idea');
    const generate = byId('generate');
    if (!idea || !generate) {
      console.error('Retzef AI Builder: required elements are missing.');
      return;
    }

    idea.addEventListener('input', () => {
      byId('count').textContent = String(idea.value.length);
    });

    document.querySelectorAll('[data-example]').forEach((button) => {
      button.addEventListener('click', () => {
        idea.value = button.dataset.example || '';
        byId('count').textContent = String(idea.value.length);
        idea.focus();
      });
    });

    generate.addEventListener('click', () => {
      try {
        const text = idea.value.trim();
        if (!text) {
          setStatus('Please describe your AI first.', true);
          idea.focus();
          return;
        }
        generate.disabled = true;
        setStatus('Creating your AI blueprint...');
        draft = buildBlueprint(text);
        fill(draft);
        byId('result').scrollIntoView({ behavior: 'smooth', block: 'start' });
      } catch (error) {
        console.error('Retzef AI Builder error:', error);
        setStatus('Could not create the blueprint. Please refresh and try again.', true);
      } finally {
        generate.disabled = false;
      }
    });

    byId('save').addEventListener('click', async () => {
      try {
        if (!draft) return setStatus('Create a blueprint first.', true);
        const item = currentDraft();
        if (!item.name) return setStatus('Please enter an AI name.', true);
        if (!window.RetzefCloud?.ready) return setStatus('Cloud storage is unavailable. Refresh and try again.', true);
        const user = await window.RetzefCloud.requireUser();
        if (!user) return;
        setStatus('Saving assistant to Retzef Cloud…');
        const saved = await window.RetzefCloud.saveProject({
          id: item.cloudProjectId, name: item.name, project_type: 'ai',
          description: item.description || item.sourceIdea || '',
          files: { 'assistant.json': JSON.stringify(item, null, 2) },
          metadata: { kind: 'ai-assistant', blueprint: item }
        });
        item.cloudProjectId = saved.id;
        const list = readSaved();
        const index = list.findIndex((entry) => entry.id === item.id);
        if (index >= 0) list[index] = item; else list.unshift(item);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
        draft = item;
        setStatus('Saved to Retzef Cloud. You can reopen it from My Projects.');
      } catch (error) {
        console.error('Retzef AI Builder cloud save error:', error);
        setStatus(error.message || 'Could not save to the cloud. Please try again.', true);
      }
    });

    byId('download').addEventListener('click', () => {
      if (!draft) return setStatus('Create a blueprint first.', true);
      const item = currentDraft();
      const url = URL.createObjectURL(new Blob([JSON.stringify(item, null, 2)], { type: 'application/json' }));
      const link = document.createElement('a');
      link.href = url;
      link.download = (item.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'retzef-ai') + '.json';
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
      setStatus('Blueprint exported as JSON.');
    });

    byId('reset').addEventListener('click', () => {
      idea.value = '';
      byId('count').textContent = '0';
      byId('result').hidden = true;
      draft = null;
      setStatus('Ready for a new AI idea.');
      idea.focus();
    });
    const projectId = new URLSearchParams(location.search).get('project');
    if (projectId && window.RetzefCloud?.ready) {
      (async () => {
        try {
          const user = await window.RetzefCloud.requireUser();
          if (!user) return;
          const project = await window.RetzefCloud.getProject(projectId);
          const blueprint = project.metadata?.blueprint;
          if (!blueprint) throw new Error('This project does not contain an AI blueprint.');
          draft = { ...blueprint, cloudProjectId: project.id };
          idea.value = blueprint.sourceIdea || project.description || '';
          byId('count').textContent = String(idea.value.length);
          fill(draft);
          setStatus('Assistant loaded from Retzef Cloud. Save changes to sync them.');
          document.title = project.name + ' — Retzef AI Builder';
        } catch (error) { setStatus(error.message || 'Could not load this assistant.', true); }
      })();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
