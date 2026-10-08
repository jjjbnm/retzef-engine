(() => {
  const toast = document.querySelector('#studio-toast');
  let toastTimer;
  const showToast = (message) => { toast.textContent = message; toast.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 2400); };
  const modes = {
    web: { title: 'אתר חדש', scene: 'דף הבית', headline: 'לא צריך<br><em>מוטיבציה.</em><br>צריך רצף.', tag: 'RETZEF / 01', layer: 'Hero / פתיחה' },
    app: { title: 'אפליקציה חדשה', scene: 'מסך Dashboard', headline: 'הכל במקום<br><em>אחד.</em>', tag: 'APP FLOW / 01', layer: 'Dashboard / פתיחה' },
    game: { title: 'משחק חדש', scene: 'Level 01', headline: 'בונים עולם<br><em>לשחק בו.</em>', tag: 'GAME WORLD / 01', layer: 'World / פתיחה' }
  };
  document.querySelectorAll('[data-mode]').forEach((tab) => tab.addEventListener('click', () => {
    document.querySelectorAll('[data-mode]').forEach((item) => item.classList.toggle('active', item === tab));
    const mode = modes[tab.dataset.mode];
    document.querySelector('#project-title').innerHTML = `${mode.title} <span>·</span> ${mode.scene}`;
    document.querySelector('#scene-name').textContent = mode.scene;
    document.querySelector('#canvas-tag').textContent = mode.tag;
    document.querySelector('#canvas-headline').innerHTML = mode.headline;
    document.querySelector('#object-title').textContent = mode.layer;
    document.querySelector('#selection-status').textContent = `נבחר: ${mode.layer}`;
    showToast(`נפתח מסלול ${tab.textContent} — הכל מוכן לבנייה.`);
  }));
  document.querySelectorAll('[data-device]').forEach((device) => device.addEventListener('click', () => {
    document.querySelectorAll('[data-device]').forEach((item) => item.classList.toggle('active', item === device));
    document.querySelector('#design-canvas').classList.toggle('mobile', device.dataset.device === 'mobile');
    showToast(device.dataset.device === 'mobile' ? 'תצוגת Mobile הופעלה.' : 'תצוגת Desktop הופעלה.');
  }));
  document.querySelectorAll('[data-layer]').forEach((layer) => layer.addEventListener('click', () => {
    document.querySelectorAll('[data-layer]').forEach((item) => item.classList.toggle('selected', item === layer));
    document.querySelector('#object-title').textContent = layer.textContent.trim();
    document.querySelector('#selection-status').textContent = `נבחר: ${layer.textContent.trim()}`;
  }));
  document.querySelector('[data-add]').addEventListener('click', () => showToast('חלונית הרכיבים תיפתח כאן — הוסיפו טקסט, כפתור או מדיה.'));
  document.querySelector('[data-template]').addEventListener('click', () => showToast('בחירת תבנית חדשה זמינה בגרסת ה‑MVP הבאה.'));
  document.querySelector('[data-ai]').addEventListener('click', () => showToast('Retzef AI מציע: קצרו את הכותרת ושמרו פעולה אחת ברורה.'));
  document.querySelector('[data-run]').addEventListener('click', () => showToast('Preview רץ — הקנבס מוכן להצגה.'));
  document.querySelector('[data-publish]').addEventListener('click', () => showToast('הפרויקט מוכן לפרסום. החיבור ל‑Vercel יופעל בגרסה הבאה.'));
})();

  if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
