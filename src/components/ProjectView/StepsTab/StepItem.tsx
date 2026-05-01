import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { Step } from '../../../types';

interface Props {
  step: Step;
  index: number;
  onDelete: (id: string) => void;
  onEdit: (id: string, description: string) => void;
}

export function StepItem({ step, index, onDelete, onEdit }: Props) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: step.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`flex gap-3 items-start bg-white border rounded-xl p-4 ${
        isDragging ? 'border-blue-400 shadow-lg opacity-75' : 'border-gray-200'
      }`}
    >
      <button
        {...attributes}
        {...listeners}
        className="text-gray-300 hover:text-gray-500 transition-colors cursor-grab active:cursor-grabbing mt-1 shrink-0 touch-none"
        aria-label="Drag to reorder"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
          <circle cx="5" cy="4" r="1.5" />
          <circle cx="11" cy="4" r="1.5" />
          <circle cx="5" cy="8" r="1.5" />
          <circle cx="11" cy="8" r="1.5" />
          <circle cx="5" cy="12" r="1.5" />
          <circle cx="11" cy="12" r="1.5" />
        </svg>
      </button>

      <div className="flex items-start justify-center w-7 h-7 rounded-full bg-blue-600 text-white text-xs font-bold shrink-0 mt-0.5">
        {index + 1}
      </div>

      <textarea
        value={step.description}
        onChange={e => onEdit(step.id, e.target.value)}
        placeholder="Describe this step..."
        rows={2}
        className="flex-1 text-sm text-gray-800 placeholder-gray-400 resize-none focus:outline-none leading-relaxed bg-transparent"
      />

      <button
        onClick={() => onDelete(step.id)}
        className="text-gray-300 hover:text-red-400 transition-colors shrink-0 mt-0.5"
        aria-label="Delete step"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" />
        </svg>
      </button>
    </div>
  );
}
