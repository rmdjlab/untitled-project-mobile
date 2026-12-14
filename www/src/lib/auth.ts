import { supabase } from "./backend";
import type { Session } from "@supabase/supabase-js";

function client() {
  if (!supabase) throw new Error("Backend not connected yet — add your project URL and anon key to .env.");
  return supabase;
}

export async function signUp(email: string, password: string) {
  const { data, error } = await client().auth.signUp({ email, password });
  if (error) throw error;
  return data;
}

export async function signIn(email: string, password: string) {
  const { data, error } = await client().auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data;
}

export async function signOut() {
  const { error } = await client().auth.signOut();
  if (error) throw error;
}

export async function getSession(): Promise<Session | null> {
  if (!supabase) return null;
  const { data } = await supabase.auth.getSession();
  return data.session ?? null;
}

/** Keeps the app in sync with sign-in, sign-out and token refresh. */
export function onAuthChange(handler: (session: Session | null) => void) {
  if (!supabase) return () => {};
  const { data } = supabase.auth.onAuthStateChange((_event, session) => handler(session));
  return () => data.subscription.unsubscribe();
}