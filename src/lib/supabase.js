import { createClient } from '@supabase/supabase-js';

export const SUPABASE_URL = 'https://rjvzqgvbkowfmfvkaudx.supabase.co';
export const SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJqdnpxZ3Zia293Zm1mdmthdWR4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTgwNTgwNzAsImV4cCI6MjExMzYzNDA3MH0.zzP2Y9YY1TF2tX2AJDlYDkxi0pbnr_nGdWYPl2Lw3LM';

let _client = null;
export function getSupabase() {
  if (_client) return _client;
  try {
    _client = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true
      }
    });
  } catch {
    return null;
  }
  return _client;
}

export const supabase = getSupabase();

export async function signInWithGoogle() {
  const client = getSupabase();
  if (!client) return { error: new Error('Supabase client unavailable') };
  return client.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: window.location.origin
    }
  });
}

export async function signOutUser() {
  const client = getSupabase();
  if (!client) return { error: null };
  return client.auth.signOut();
}

export async function loadCloudProgress(userId) {
  const client = getSupabase();
  if (!client || !userId) return null;
  try {
    const { data, error } = await client
      .from('player_progress')
      .select('scene_idx, laporan, lapangan, warga, history, unlocked_endings')
      .eq('user_id', userId)
      .maybeSingle();
    if (error || !data) return null;
    return {
      idx: data.scene_idx ?? 0,
      laporan: data.laporan ?? 0,
      lapangan: data.lapangan ?? 60,
      warga: data.warga ?? 60,
      history: Array.isArray(data.history) ? data.history : [],
      unlockedEndings: Array.isArray(data.unlocked_endings) ? data.unlocked_endings : []
    };
  } catch {
    return null;
  }
}

export async function saveCloudProgress(userId, progress) {
  const client = getSupabase();
  if (!client || !userId) return;
  let unlocked = [];
  try {
    const raw = localStorage.getItem('ls_unlocked_endings');
    const arr = raw ? JSON.parse(raw) : [];
    if (Array.isArray(arr)) unlocked = arr;
  } catch {
    // ignore
  }
  try {
    await client.from('player_progress').upsert(
      {
        user_id: userId,
        scene_idx: progress.idx ?? 0,
        laporan: progress.laporan ?? 0,
        lapangan: progress.lapangan ?? 60,
        warga: progress.warga ?? 60,
        history: progress.history ?? [],
        unlocked_endings: unlocked,
        updated_at: new Date().toISOString()
      },
      { onConflict: 'user_id' }
    );
  } catch {
    // ignore
  }
}
