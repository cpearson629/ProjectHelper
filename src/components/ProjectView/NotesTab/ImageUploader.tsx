import { useRef } from 'react';
import type { ProjectImage } from '../../../types';

interface Props {
  onUpload: (image: ProjectImage) => void;
}

export function ImageUploader({ onUpload }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = () => {
        onUpload({
          id: crypto.randomUUID(),
          dataUrl: reader.result as string,
          caption: file.name.replace(/\.[^/.]+$/, ''),
          addedAt: Date.now(),
        });
      };
      reader.readAsDataURL(file);
    });
    if (inputRef.current) inputRef.current.value = '';
  }

  return (
    <button
      onClick={() => inputRef.current?.click()}
      className="shrink-0 w-32 h-32 border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center gap-1 text-gray-400 hover:border-blue-400 hover:text-blue-500 transition-colors cursor-pointer"
    >
      <span className="text-3xl">📷</span>
      <span className="text-xs font-medium">Add photo</span>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={handleChange}
      />
    </button>
  );
}
