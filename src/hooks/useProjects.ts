import { useState, useCallback, useRef } from 'react';
import type { Project } from '../types';
import { loadState, saveState } from '../lib/storage';

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>(() => loadState().projects);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const persist = useCallback((updated: Project[]) => {
    saveState({ projects: updated, schemaVersion: 1 });
  }, []);

  const debouncedPersist = useCallback((updated: Project[]) => {
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => persist(updated), 500);
  }, [persist]);

  const createProject = useCallback((name: string) => {
    const project: Project = {
      id: crypto.randomUUID(),
      name,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      notes: '',
      images: [],
      steps: [],
    };
    setProjects(prev => {
      const next = [project, ...prev];
      persist(next);
      return next;
    });
    return project.id;
  }, [persist]);

  const updateProject = useCallback((updated: Project, debounce = false) => {
    const stamped = { ...updated, updatedAt: Date.now() };
    setProjects(prev => {
      const next = prev.map(p => p.id === stamped.id ? stamped : p);
      if (debounce) debouncedPersist(next);
      else persist(next);
      return next;
    });
  }, [persist, debouncedPersist]);

  const deleteProject = useCallback((id: string) => {
    setProjects(prev => {
      const next = prev.filter(p => p.id !== id);
      persist(next);
      return next;
    });
  }, [persist]);

  return { projects, createProject, updateProject, deleteProject };
}
