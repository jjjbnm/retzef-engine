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
      ? 'Open the share menu and choose <strong>“Add to Home Screen”</strong> to place retzef engine beside your apps.'
      : 'Open your browser menu and choose <strong>“Add to Home Screen”</strong> or <strong>“Install app”</strong> to place retzef engine beside your apps.';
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
    if (outcome === 'accepted') showToast('retzef engine was added to your home screen. Keep going.');
  }));

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    showToast('Installation complete — your rhythm is ready.');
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
      button.textContent = 'Checked in ✓';
      card.querySelector('.streak-details span').textContent = `${days} day streak · weekly goal ${progress}%`;
      card.querySelector('.streak-progress span').style.width = `${progress}%`;
      showToast('Nice. One more day added to the rhythm.');
    });
  });

  document.querySelector('#streak-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const input = document.querySelector('#streak-input');
    const value = input.value.trim();
    if (!value) {
      input.focus();
      showToast('Write a small step to start a rhythm.');
      return;
    }
    const card = document.createElement('article');
    card.className = 'streak-card';
    card.dataset.days = '0';
    card.innerHTML = `<div class="streak-icon mint-icon">${value.charAt(0)}</div><div class="streak-details"><h4></h4><span>0 day streak · starting today</span></div><button class="check-button" type="button" data-check>Checked in today</button><div class="streak-progress"><span style="width:4%"></span></div>`;
    card.querySelector('h4').textContent = value;
    card.querySelector('[data-check]').addEventListener('click', function () {
      if (this.classList.contains('checked')) return;
      card.dataset.days = '1';
      this.classList.add('checked');
      this.textContent = 'Checked in ✓';
      card.querySelector('.streak-details span').textContent = '1 day streak · weekly goal 14%';
      card.querySelector('.streak-progress span').style.width = '14%';
      showToast('First step checked in. This starts here.');
    });
    document.querySelector('#streak-list').appendChild(card);
    input.value = '';
    showToast('The rhythm was added to your board.');
  });

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
  }
})();
