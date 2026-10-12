(() => {
  const $ = (selector) => document.querySelector(selector);
  const toast = $('#toast');
  let toastTimer;
  const showToast = (message) => {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  };
  const get = (key, fallback = '') => {
    try { return localStorage.getItem('retzef.' + key) ?? fallback; } catch (_) { return fallback; }
  };
  const set = (key, value) => {
    try { localStorage.setItem('retzef.' + key, value); return true; } catch (_) { showToast('Browser storage is unavailable.'); return false; }
  };
  const applyTheme = (theme) => {
    document.body.classList.toggle('light-theme', theme === 'light' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: light)').matches));
    document.body.classList.toggle('reduce-motion', get('reduceMotion', 'false') === 'true');
    document.querySelectorAll('[data-theme]').forEach((button) => button.classList.toggle('active', button.dataset.theme === theme));
  };
  const initialName = get('displayName');
  $('#display-name').value = initialName;
  const refreshName = (value) => {
    const clean = value.trim() || 'Your profile';
    $('#profile-preview-name').textContent = clean;
    $('#avatar-preview').textContent = clean.charAt(0).toUpperCase();
  };
  refreshName(initialName);
  $('#display-name').addEventListener('input', (event) => refreshName(event.target.value));
  $('#profile-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const value = $('#display-name').value.trim().slice(0, 32);
    set('displayName', value);
    refreshName(value);
    showToast('Profile preferences saved on this device.');
  });
  const theme = get('theme', 'dark');
  applyTheme(theme);
  document.querySelectorAll('[data-theme]').forEach((button) => button.addEventListener('click', () => {
    set('theme', button.dataset.theme);
    applyTheme(button.dataset.theme);
    showToast('Appearance preference updated.');
  }));
  $('#reduce-motion').checked = get('reduceMotion', 'false') === 'true';
  $('#remember-device').checked = get('rememberDevice', 'true') !== 'false';
  $('#reduce-motion').addEventListener('change', (event) => {
    set('reduceMotion', String(event.target.checked));
    applyTheme(get('theme', 'dark'));
    showToast('Motion preference updated.');
  });
  $('#remember-device').addEventListener('change', (event) => {
    set('rememberDevice', String(event.target.checked));
    showToast(event.target.checked ? 'Preferences will remain on this device.' : 'Remember-device preference turned off.');
  });
  $('#clear-local').addEventListener('click', () => {
    const accepted = window.confirm('Clear your Retzef Engine local preferences and recent-project shortcuts on this device?');
    if (!accepted) return;
    ['displayName','theme','reduceMotion','rememberDevice','recentProjects'].forEach((key) => { try { localStorage.removeItem('retzef.' + key); } catch (_) {} });
    $('#display-name').value = '';
    $('#reduce-motion').checked = false;
    $('#remember-device').checked = true;
    refreshName('');
    applyTheme('dark');
    showToast('Local Retzef Engine preferences cleared.');
  });
})();