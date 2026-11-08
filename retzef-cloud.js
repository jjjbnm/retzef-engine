(() => {
  'use strict';
  const SUPABASE_URL = 'https://uupkonmvwzmsmdyhcjik.supabase.co';
  const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_pZgfNu7OvlPku7K6T5dW3w_5UIfnltJ';
  if (!window.supabase || typeof window.supabase.createClient !== 'function') {
    console.error('Retzef Cloud: Supabase SDK did not load.');
    window.RetzefCloud = { ready: false };
    return;
  }
  const client = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
  });
  const safeNext = (value) => value && value.startsWith('/') && !value.startsWith('//') ? value : '/projects.html';
  const getUser = async () => {
    const { data, error } = await client.auth.getUser();
    if (error) return null;
    return data.user || null;
  };
  const requireUser = async () => {
    const user = await getUser();
    if (!user) {
      const next = location.pathname + location.search;
      location.replace('/auth.html?next=' + encodeURIComponent(safeNext(next)));
      return null;
    }
    return user;
  };
  const signUp = async (email, password, next) => client.auth.signUp({
    email, password,
    options: { emailRedirectTo: location.origin + '/auth.html?next=' + encodeURIComponent(safeNext(next)) }
  });
  const signIn = async (email, password) => client.auth.signInWithPassword({ email, password });
  const signOut = async () => client.auth.signOut();
  const listProjects = async () => {
    const user = await requireUser();
    if (!user) return [];
    const { data, error } = await client.from('retzef_projects')
      .select('id,name,project_type,description,metadata,created_at,updated_at')
      .is('deleted_at', null).order('updated_at', { ascending: false });
    if (error) throw error;
    return data || [];
  };
  const getProject = async (id) => {
    const user = await requireUser();
    if (!user) throw new Error('Sign in to open your projects.');
    const { data, error } = await client.from('retzef_projects').select('*').eq('id', id).is('deleted_at', null).single();
    if (error) throw error;
    return data;
  };
  const saveProject = async (input) => {
    const user = await requireUser();
    if (!user) throw new Error('Sign in to save your project.');
    const row = {
      owner_id: user.id,
      name: String(input.name || 'Untitled project').slice(0, 120),
      project_type: String(input.project_type || 'app').slice(0, 40),
      description: String(input.description || ''),
      files: input.files && typeof input.files === 'object' ? input.files : {},
      metadata: input.metadata && typeof input.metadata === 'object' ? input.metadata : {},
      updated_at: new Date().toISOString()
    };
    let request;
    if (input.id) {
      request = client.from('retzef_projects').update(row).eq('id', input.id).select('*').single();
    } else {
      request = client.from('retzef_projects').insert(row).select('*').single();
    }
    const { data, error } = await request;
    if (error) throw error;
    return data;
  };
  const softDeleteProject = async (id) => {
    const user = await requireUser();
    if (!user) throw new Error('Sign in to manage your projects.');
    const { error } = await client.from('retzef_projects').update({ deleted_at: new Date().toISOString() }).eq('id', id);
    if (error) throw error;
  };
  window.RetzefCloud = { ready: true, client, getUser, requireUser, signUp, signIn, signOut, listProjects, getProject, saveProject, softDeleteProject, safeNext };
})();