export interface Step {
  id: string;
  description: string;
  createdAt: number;
}

export interface ProjectImage {
  id: string;
  dataUrl: string;
  caption: string;
  addedAt: number;
}

export interface Project {
  id: string;
  name: string;
  createdAt: number;
  updatedAt: number;
  notes: string;
  images: ProjectImage[];
  steps: Step[];
}

export interface AppState {
  projects: Project[];
  schemaVersion: 1;
}
