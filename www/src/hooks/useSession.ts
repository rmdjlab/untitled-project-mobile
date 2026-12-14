import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { getSession, onAuthChange } from "../lib/auth";

export function useSession() {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    getSession()
      .then((s) => { if (alive) setSession(s); })
      .finally(() => { if (alive) setLoading(false); });
    return onAuthChange((s) => setSession(s));
  }, []);

  return { session, loading, user: session?.user ?? null };
}