(() => {
  const $ = (id) => document.getElementById(id);
  const params = new URLSearchParams(location.search);
  const next = window.RetzefCloud?.safeNext ? window.RetzefCloud.safeNext(params.get('next')) : '/projects.html';
  let mode = 'signin';
  const setMessage = (text, error = false) => { $('message').textContent = text; $('message').classList.toggle('error', error); };
  const setMode = (value) => {
    mode = value;
    $('signin-tab').classList.toggle('active', mode === 'signin');
    $('signup-tab').classList.toggle('active', mode === 'signup');
    $('title').textContent = mode === 'signup' ? 'Create your account.' : 'Welcome back.';
    $('subtitle').textContent = mode === 'signup' ? 'Create an account to keep your projects saved in the cloud.' : 'Sign in to access your projects from any device.';
    $('submit').textContent = mode === 'signup' ? 'Create account' : 'Sign in';
    $('password').autocomplete = mode === 'signup' ? 'new-password' : 'current-password';
    setMessage('');
  };
  $('signin-tab').addEventListener('click', () => setMode('signin'));
  $('signup-tab').addEventListener('click', () => setMode('signup'));
  (async () => {
    if (!window.RetzefCloud?.ready) return setMessage('Cloud connection could not load. Refresh and try again.', true);
    const user = await window.RetzefCloud.getUser();
    if (user) { location.replace(next); return; }
    $('auth-form').addEventListener('submit', async (event) => {
      event.preventDefault();
      const email = $('email').value.trim();
      const password = $('password').value;
      const button = $('submit');
      button.disabled = true;
      setMessage(mode === 'signup' ? 'Creating your account…' : 'Signing in…');
      try {
        const result = mode === 'signup'
          ? await window.RetzefCloud.signUp(email, password, next)
          : await window.RetzefCloud.signIn(email, password);
        if (result.error) throw result.error;
        if (mode === 'signup' && !result.data.session) {
          setMode('signin');
          setMessage('Account created. Check your email and confirm the address, then return here to sign in.');
        } else {
          location.replace(next);
        }
      } catch (error) {
        setMessage(error.message || 'Authentication failed. Please try again.', true);
      } finally { button.disabled = false; }
    });
  })();
})();