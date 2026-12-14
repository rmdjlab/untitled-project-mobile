import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Workflow from "./components/Workflow";
import { useSession } from "./hooks/useSession";
import { signUp, signIn, signOut } from "./lib/auth";
import { backendConfigured } from "./lib/backend";
import { 
  listProjects, 
  createProject, 
  updateProjectStatus, 
  updateProjectPriority, 
  deleteProject, 
  type Project 
} from "./lib/projects";
import { 
  Plus, 
  Trash2, 
  AlertTriangle, 
  Sparkles, 
  Database, 
  ArrowRight,
  CheckCircle,
  Clock,
  Inbox,
  Lock,
  ChevronDown,
  Info
} from "lucide-react";

// Local storage backup for offline/mock state if Supabase is not connected yet
const LOCAL_STORAGE_KEY = "untitled_project_planner_local_db";
const INITIAL_DEMO_PROJECTS: Project[] = [
  {
    id: "demo-1",
    user_id: "demo-user",
    title: "Configure PostgreSQL Row-Level Security",
    notes: "Run the SQL command to enable RLS on the projects table and add tenant isolation policy.",
    status: "In Progress",
    priority: "Critical",
    created_at: new Date().toISOString()
  },
  {
    id: "demo-2",
    user_id: "demo-user",
    title: "Refactor global workspace CSS variables",
    notes: "Switch default focus ring states to high-contrast premium indigo shades.",
    status: "Backlog",
    priority: "High",
    created_at: new Date(Date.now() - 3600000).toISOString()
  },
  {
    id: "demo-3",
    user_id: "demo-user",
    title: "Benchmark interactive canvas loading speeds",
    notes: "Optimise responsive images and lazy-load third party vector graphs.",
    status: "Completed",
    priority: "Low",
    created_at: new Date(Date.now() -