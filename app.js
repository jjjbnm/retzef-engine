(() => {
  const installButtons = [...document.querySelectorAll('[data-install]')];
  const installModal = document.querySelector('#install-modal');
  const installCopy = document.querySelector('#install-copy');
  const toast = document.querySelector('#toast');
  let deferredPrompt = null;
  let toastTimer;

  const showToast = (message) => {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
  };

  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  const openInstallHelp = () => {
    installCopy.innerHTML = isIOS
      ? 'פתחו את תפריט השיתוף בדפדפן ובחרו <strong>“הוסף למסך הבית”</strong> כדי להציב את מנוע רצף ליד כל האפליקציות שלכם.'
      : 'פתחו את תפריט הדפדפן ובחרו <strong>“הוסף למסך הבית”</strong> או <strong>“התקן אפליקציה”</strong> כדי להציב את מנוע רצף ליד כל האפליקציות שלכם.';
    installModal.hidden = false;
  };

  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferredPrompt = event;
    installButtons.forEach((button) => button.classList.add('is-ready'));
  });

  installButtons.forEach((button) => button.addEventListener('click', async () => {
    if (!deferredPrompt) {
      openInstallHelp();
      return;
    }
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    deferredPrompt = null;
    if (outcome === 'accepted') showToast('מנוע רצף נוסף למסך הבית. ממשיכים מכאן.');
  }));

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    showToast('ההתקנה הושלמה — הרצף שלכם מוכן.');
  });

  document.querySelectorAll('[data-close-modal]').forEach((button) => {
    button.addEventListener('click', () => { installModal.hidden = true; });
  });
  installModal.addEventListener('click', (event) => {
    if (event.target === installModal) installModal.hidden = true;
  });

  document.querySelectorAll('[data-scroll-demo]').forEach((button) => {
    button.addEventListener('click', () => document.querySelector('#demo').scrollIntoView({ behavior: 'smooth' }));
  });

  document.querySelectorAll('[data-check]').forEach((button) => {
    button.addEventListener('click', () => {
      if (button.classList.contains('checked')) return;
      const card = button.closest('.streak-card');
      const days = Number(card.dataset.days || 0) + 1;
      const progress = Math.min(100, 72 + Math.round(days / 3));
      card.dataset.days = String(days);
      button.classList.add('checked');
      button.textContent = 'סומן להיום ✓';
      card.querySelector('.streak-details span').textContent = `${days} ימים ברצף · היעד השבועי ${progress}%`;
      card.querySelector('.streak-progress span').style.width = `${progress}%`;
      showToast('יפה. עוד יום אחד נכנס לרצף.');
    });
  });

  document.querySelector('#streak-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const input = document.querySelector('#streak-input');
    const value = input.value.trim();
    if (!value) {
      input.focus();
      showToast('כתבו צעד קטן כדי לפתוח רצף.');
      return;
    }
    const card = document.createElement('article');
    card.className = 'streak-card';
    card.dataset.days = '0';
    card.innerHTML = `<div class="streak-icon mint-icon">${value.charAt(0)}</div><div class="streak-details"><h4></h4><span>0 ימים ברצף · מתחילים היום</span></div><button class="check-button" type="button" data-check>סימנתי היום</button><div class="streak-progress"><span style="width:4%"></span></div>`;
    card.querySelector('h4').textContent = value;
    card.querySelector('[data-check]').addEventListener('click', function () {
      if (this.classList.contains('checked')) return;
      card.dataset.days = '1';
      this.classList.add('checked');
      this.textContent = 'סומן להיום ✓';
      card.querySelector('.streak-details span').textContent = '1 ימים ברצף · היעד השבועי 14%';
      card.querySelector('.streak-progress span').style.width = '14%';
      showToast('הצעד הראשון מסומן. זה מתחיל כאן.');
    });
    document.querySelector('#streak-list').appendChild(card);
    input.value = '';
    showToast('הרצף נוסף ללוח שלכם.');
  });

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
  }
})();
