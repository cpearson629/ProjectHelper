import { useState } from 'react';
import type { ProjectImage } from '../../../types';
import { ImageUploader } from './ImageUploader';

interface Props {
  notes: string;
  images: ProjectImage[];
  onNotesChange: (notes: string) => void;
  onImagesChange: (images: ProjectImage[]) => void;
}

export function NotesTab({ notes, images, onNotesChange, onImagesChange }: Props) {
  const [lightbox, setLightbox] = useState<ProjectImage | null>(null);
  const [editingCaption, setEditingCaption] = useState<string | null>(null);

  function handleAddImage(image: ProjectImage) {
    onImagesChange([...images, image]);
  }

  function handleDeleteImage(id: string) {
    onImagesChange(images.filter(img => img.id !== id));
  }

  function handleCaptionChange(id: string, caption: string) {
    onImagesChange(images.map(img => img.id === id ? { ...img, caption } : img));
  }

  return (
    <div className="flex flex-col gap-6 p-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
        <textarea
          value={notes}
          onChange={e => onNotesChange(e.target.value)}
          placeholder="Write anything useful — part numbers, observations, warnings..."
          rows={10}
          className="w-full border border-gray-300 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-y text-sm leading-relaxed"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Photos {images.length > 0 && <span className="text-gray-400 font-normal">({images.length})</span>}
        </label>
        <div className="flex gap-3 flex-wrap">
          {images.map(img => (
            <div key={img.id} className="relative group w-32">
              <img
                src={img.dataUrl}
                alt={img.caption}
                onClick={() => setLightbox(img)}
                className="w-32 h-32 object-cover rounded-xl cursor-pointer hover:opacity-90 transition-opacity border border-gray-200"
              />
              <button
                onClick={() => handleDeleteImage(img.id)}
                className="absolute top-1 right-1 bg-black/60 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/80"
                aria-label="Remove photo"
              >
                ✕
              </button>
              {editingCaption === img.id ? (
                <input
                  autoFocus
                  value={img.caption}
                  onChange={e => handleCaptionChange(img.id, e.target.value)}
                  onBlur={() => setEditingCaption(null)}
                  onKeyDown={e => { if (e.key === 'Enter' || e.key === 'Escape') setEditingCaption(null); }}
                  className="w-full mt-1 text-xs border border-gray-300 rounded px-1 py-0.5 focus:outline-none focus:ring-1 focus:ring-blue-400"
                />
              ) : (
                <p
                  onClick={() => setEditingCaption(img.id)}
                  className="text-xs text-gray-500 mt-1 truncate cursor-pointer hover:text-gray-700"
                  title={img.caption}
                >
                  {img.caption || 'Add caption'}
                </p>
              )}
            </div>
          ))}
          <ImageUploader onUpload={handleAddImage} />
        </div>
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
          onClick={() => setLightbox(null)}
        >
          <div className="relative max-w-4xl max-h-full">
            <img
              src={lightbox.dataUrl}
              alt={lightbox.caption}
              className="max-w-full max-h-[85vh] object-contain rounded-xl"
              onClick={e => e.stopPropagation()}
            />
            {lightbox.caption && (
              <p className="text-white text-center mt-3 text-sm opacity-80">{lightbox.caption}</p>
            )}
            <button
              onClick={() => setLightbox(null)}
              className="absolute -top-3 -right-3 bg-white text-gray-800 rounded-full w-8 h-8 flex items-center justify-center hover:bg-gray-100 transition-colors shadow-lg font-bold"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
