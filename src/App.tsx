import { useState } from 'react';
import { useProjects } from './hooks/useProjects';
import { ProjectList } from './components/ProjectList/ProjectList';
import { ProjectView } from './components/ProjectView/ProjectView';
import type { Project } from './types';

function App() {
  const { projects, createProject, updateProject, deleteProject } = useProjects();
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);

  const activeProject = activeProjectId
    ? projects.find(p => p.id === activeProjectId) ?? null
    : null;

  function handleCreate(name: string) {
    const id = createProject(name);
    setActiveProjectId(id);
  }

  function handleUpdate(updated: Project, debounce = false) {
    updateProject(updated, debounce);
  }

  if (activeProject) {
    return (
      <ProjectView
        project={activeProject}
        onUpdate={handleUpdate}
        onBack={() => setActiveProjectId(null)}
      />
    );
  }

  return (
    <ProjectList
      projects={projects}
      onOpen={setActiveProjectId}
      onCreate={handleCreate}
      onDelete={deleteProject}
    />
  );
}

export default App;
