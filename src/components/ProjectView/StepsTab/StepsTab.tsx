import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  arrayMove,
} from '@dnd-kit/sortable';
import type { Step } from '../../../types';
import { useUndo } from '../../../hooks/useUndo';
import { StepItem } from './StepItem';
import { AddStepForm } from './AddStepForm';

interface Props {
  steps: Step[];
  onStepsChange: (steps: Step[]) => void;
}

export function StepsTab({ steps, onStepsChange }: Props) {
  const { state, setState, undo, canUndo } = useUndo<Step[]>(steps);

  function commit(next: Step[]) {
    setState(next);
    onStepsChange(next);
  }

  function handleUndo() {
    const prev = undo();
    onStepsChange(prev);
  }

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = state.findIndex(s => s.id === active.id);
    const newIndex = state.findIndex(s => s.id === over.id);
    commit(arrayMove(state, oldIndex, newIndex));
  }

  function handleAdd(description: string) {
    commit([...state, { id: crypto.randomUUID(), description, createdAt: Date.now() }]);
  }

  function handleDelete(id: string) {
    commit(state.filter(s => s.id !== id));
  }

  function handleEdit(id: string, description: string) {
    commit(state.map(s => s.id === id ? { ...s, description } : s));
  }

  return (
    <div className="flex flex-col gap-3 p-6">
      <div className="flex items-center justify-between mb-1">
        <p className="text-sm text-gray-500">
          {state.length === 0
            ? 'No steps yet. Add the first one below.'
            : `${state.length} step${state.length !== 1 ? 's' : ''}`}
        </p>
        <button
          onClick={handleUndo}
          disabled={!canUndo}
          className="flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 7v6h6" />
            <path d="M3 13C5 7 11 3 18 5a9 9 0 0 1 3 15" />
          </svg>
          Undo
        </button>
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext items={state.map(s => s.id)} strategy={verticalListSortingStrategy}>
          <div className="flex flex-col gap-2">
            {state.map((step, index) => (
              <StepItem
                key={step.id}
                step={step}
                index={index}
                onDelete={handleDelete}
                onEdit={handleEdit}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      <AddStepForm onAdd={handleAdd} />
    </div>
  );
}
