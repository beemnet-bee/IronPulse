import React, { useState, useEffect } from 'react';
import { MuscleGroup } from '../types';
import { Image, Upload, Link as LinkIcon, Check, Sparkles, AlertCircle, Plus, Trash2 } from 'lucide-react';

interface ExerciseVisualProps {
  exerciseId: string;
  exerciseName: string;
  targetMuscle: MuscleGroup;
  customImageUrl?: string;
  onSaveCustomImage?: (newUrl: string) => void;
  className?: string;
}

export const ExerciseVisual: React.FC<ExerciseVisualProps> = ({
  exerciseId,
  exerciseName,
  targetMuscle,
  customImageUrl,
  onSaveCustomImage,
  className = 'h-52 w-full'
}) => {
  const [isEditingImage, setIsEditingImage] = useState(false);
  const [urlInput, setUrlInput] = useState('');
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [customImageUrl]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && onSaveCustomImage) {
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        const result = uploadEvent.target?.result as string;
        if (result) {
          onSaveCustomImage(result);
          setIsEditingImage(false);
          setImageError(false);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUrlSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let url = urlInput.trim();
    if (!url) return;
    if (!url.startsWith('http://') && !url.startsWith('https://') && !url.startsWith('data:')) {
      url = 'https://' + url;
    }
    if (onSaveCustomImage) {
      onSaveCustomImage(url);
      setUrlInput('');
      setIsEditingImage(false);
      setImageError(false);
    }
  };

  return (
    <div className={`relative group rounded-3xl overflow-hidden bg-slate-50 border border-slate-200 shadow-xs flex flex-col items-center justify-center transition-all ${className}`}>
      {customImageUrl && !imageError ? (
        <div className="w-full h-full relative bg-white flex items-center justify-center">
          <img
            src={customImageUrl}
            alt={exerciseName}
            className="w-full h-full object-contain p-2 bg-white"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 via-transparent to-transparent pointer-events-none" />
        </div>
      ) : (
        /* Clean Placeholder Card without any SVG diagrams */
        <div className="w-full h-full relative flex flex-col items-center justify-center p-6 text-center bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl">
          {imageError && (
            <div className="mb-2 flex items-center gap-1.5 px-3 py-1 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-700 text-[11px] font-bold">
              <AlertCircle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              <span>Image link failed to load</span>
            </div>
          )}
          <div className="p-3.5 rounded-2xl bg-orange-500/10 text-orange-500 mb-2 border border-orange-500/20">
            <Image className="w-6 h-6" />
          </div>
          <p className="text-xs font-bold text-slate-700 mb-0.5">No Exercise Image Attached</p>
          <p className="text-[11px] text-slate-500 mb-3 max-w-xs">Upload a photo/GIF or paste an image URL for {exerciseName}.</p>
          {onSaveCustomImage && (
            <button
              type="button"
              onClick={() => setIsEditingImage(true)}
              className="px-3.5 py-1.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Custom Image</span>
            </button>
          )}
        </div>
      )}

      {/* Floating Action / Image Upload Trigger when image exists */}
      {customImageUrl && !imageError && onSaveCustomImage && (
        <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5">
          <button
            type="button"
            id={`btn-custom-img-${exerciseName.replace(/\s+/g, '-').toLowerCase()}`}
            onClick={() => setIsEditingImage(!isEditingImage)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/90 hover:bg-slate-100 border border-slate-200 text-xs font-bold text-slate-800 backdrop-blur-md transition-all active:scale-95 shadow-xs cursor-pointer"
          >
            <Image className="w-3.5 h-3.5 text-orange-500" />
            <span>Change Image</span>
          </button>
        </div>
      )}

      {/* Popover / Drawer for Custom Image Upload / URL */}
      {isEditingImage && (
        <div className="absolute inset-0 z-20 bg-white/95 backdrop-blur-xl p-4 flex flex-col justify-between animate-in fade-in zoom-in-95 duration-150 border border-slate-200 rounded-3xl">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-orange-500" />
                Attach Exercise Photo / GIF
              </span>
              <button
                type="button"
                onClick={() => setIsEditingImage(false)}
                className="text-xs font-bold text-slate-600 hover:text-slate-900 px-2 py-0.5 rounded-lg bg-slate-100 border border-slate-200 cursor-pointer"
              >
                Close
              </button>
            </div>
            <p className="text-[11px] text-slate-500 mb-3">
              Upload your custom photo/gif or paste a direct image URL.
            </p>

            <form onSubmit={handleUrlSubmit} className="space-y-2">
              <div className="flex items-center gap-1.5">
                <div className="relative flex-1">
                  <LinkIcon className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                  <input
                    type="url"
                    placeholder="https://example.com/image.jpg"
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-8 pr-3 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-orange-500"
                  />
                </div>
                <button
                  type="submit"
                  disabled={!urlInput.trim()}
                  className="px-3 py-1.5 bg-orange-500 hover:bg-orange-600 disabled:opacity-50 text-white font-bold rounded-xl text-xs flex items-center gap-1 shadow-xs cursor-pointer"
                >
                  <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  Save
                </button>
              </div>
            </form>

            <div className="relative my-3 flex items-center justify-center">
              <div className="border-t border-slate-200 w-full" />
              <span className="bg-white px-2 text-[10px] text-slate-400 uppercase tracking-widest font-semibold absolute">Or file upload</span>
            </div>

            <label className="flex items-center justify-center gap-2 w-full py-2.5 px-3 border border-dashed border-slate-300 rounded-xl bg-slate-50 hover:bg-slate-100 cursor-pointer text-xs font-semibold text-slate-700 transition-colors">
              <Upload className="w-4 h-4 text-orange-500" />
              <span>Choose Photo / GIF File</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
          </div>

          {customImageUrl && (
            <button
              type="button"
              onClick={() => {
                if (onSaveCustomImage) onSaveCustomImage('');
                setIsEditingImage(false);
              }}
              className="text-[11px] text-red-500 hover:text-red-600 text-center py-1 flex items-center justify-center gap-1 font-semibold cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Remove Custom Image
            </button>
          )}
        </div>
      )}
    </div>
  );
};
