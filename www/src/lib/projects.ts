import { supabase } from "./backend";

export interface Project {
  id: string;
  user_id: string;
  title: string;
  notes: string | null;
  status: 'Backlog' | 'In Progress' | 'Completed';
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  created_at: string;
}

export async function listProjects(): Promise<Project[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data || [];
}

export async function createProject(project: Omit<Project, 'id' | 'user_id' | 'created_at'>): Promise<Project> {
  if (!supabase) throw new Error("Database not connected");
  
  // Get current user
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Authenticated user not found");

  const { data, error } = await supabase
    .from("projects")
    .insert([{ ...project, user_id: user.id }])
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function updateProjectStatus(id: string, status: Project['status']): Promise<Project> {
  if (!supabase) throw new Error("Database not connected");
  const { data, error } = await supabase
    .from("projects")
    .update({ status })
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function updateProjectPriority(id: string, priority: Project['priority']): Promise<Project> {
  if (!supabase) throw new Error("Database not connected");
  const { data, error } = await supabase
    .from("projects")
    .update({ priority })
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deleteProject(id: string): Promise<void> {
  if (!supabase) throw new Error("Database not connected");
  const { error } = await supabase
    .from("projects")
    .delete()
    .eq("id", id);
  if (error) throw error;
}