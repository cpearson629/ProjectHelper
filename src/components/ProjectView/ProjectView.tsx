import { useState } from 'react';
import type { Project, Step, ProjectImage } from '../../types';
import { NotesTab } from './NotesTab/NotesTab';
import { StepsTab } from './StepsTab/StepsTab';

type Tab = 'notes' | 'steps';

interface Props {
  project: Project;
  onUpdate: (project: Project, debounce?: boolean) => void;
  onBack: () => void;
}

export function ProjectView({ project, onUpdate, onBack }: Props) {
  const [activeTab, setActiveTab] = useState<Tab>('notes');

  function handleNotesChange(notes: string) {
    onUpdate({ ...project, notes }, true);
  }

  function handleImagesChange(images: ProjectImage[]) {
    onUpdate({ ...project, images });
  }

  function handleStepsChange(steps: Step[]) {
    onUpdate({ ...project, steps });
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center gap-4">
        <button
          onClick={onBack}
          className="text-gray-500 hover:text-gray-900 transition-colors flex items-center gap-1 text-sm font-medium"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M19 12H5M12 5l-7 7 7 7" />
          </svg>
          Projects
        </button>
        <h1 className="text-lg font-bold text-gray-900 truncate">{project.name}</h1>
      </header>

      <div className="flex border-b border-gray-200 bg-white px-6">
        {(['notes', 'steps'] as Tab[]).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-3 text-sm font-medium capitalize border-b-2 transition-colors ${
              activeTab === tab
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab === 'notes' ? '📝 Notes' : '📋 Steps'}
          </button>
        ))}
      </div>

      <div className="flex-1 max-w-2xl w-full mx-auto">
        {activeTab === 'notes' ? (
          <NotesTab
            notes={project.notes}
            images={project.images}
            onNotesChange={handleNotesChange}
            onImagesChange={handleImagesChange}
          />
        ) : (
          <StepsTab
            steps={project.steps}
            onStepsChange={handleStepsChange}
          />
        )}
      </div>
    </div>
  );
}
