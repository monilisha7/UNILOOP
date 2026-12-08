import React, { useState } from 'react';
import { X, Upload, Sparkles, Check, Image as ImageIcon, Link2, RefreshCw } from 'lucide-react';
import { REAL_ITEM_PHOTO_SUGGESTIONS, PhotoPreset } from '../data/realPhotoSuggestions';

interface ChangePhotoModalProps {
  isOpen: boolean;
  currentImageUrl: string;
  itemTitle?: string;
  productTitle?: string;
  itemCategory?: string;
  category?: string;
  onClose: () => void;
  onSavePhoto?: (newUrl: string) => void;
  onSelectPhoto?: (newUrl: string) => void;
}

export const ChangePhotoModal: React.FC<ChangePhotoModalProps> = ({
  isOpen,
  currentImageUrl,
  itemTitle,
  productTitle,
  itemCategory,
  category,
  onClose,
  onSavePhoto,
  onSelectPhoto,
}) => {
  const displayTitle = itemTitle || productTitle || 'Campus Product';
  const [selectedUrl, setSelectedUrl] = useState<string>(currentImageUrl);
  const [customUrlInput, setCustomUrlInput] = useState<string>('');
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('All');
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadFileName, setUploadFileName] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleFileProcess = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file (PNG, JPG, WEBP, etc.)');
      return;
    }
    setUploadFileName(file.name);
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        setSelectedUrl(e.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFileProcess(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFileProcess(file);
  };

  const filteredSuggestions = activeCategoryFilter === 'All'
    ? REAL_ITEM_PHOTO_SUGGESTIONS
    : REAL_ITEM_PHOTO_SUGGESTIONS.filter((p) => p.category === activeCategoryFilter);

  const handleApplyCustomUrl = () => {
    if (!customUrlInput.trim()) return;
    setSelectedUrl(customUrlInput.trim());
  };

  const handleSave = () => {
    if (onSelectPhoto) {
      onSelectPhoto(selectedUrl);
    } else if (onSavePhoto) {
      onSavePhoto(selectedUrl);
    }
    onClose();
  };

  const categories = ['All', 'Stationery & Academic', 'Books', 'Electronics', 'Hostel Essentials', 'Uniform'];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="bg-[#0F1E42] border border-white/15 rounded-3xl w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-[#0B1633]/60">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-400/30 flex items-center justify-center text-cyan-400">
              <ImageIcon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <span>Update Item Photo to Real One</span>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-lime-400/15 border border-lime-400/30 text-lime-400">
                  Real Photo Access
                </span>
              </h3>
              <p className="text-xs text-slate-400 truncate max-w-md">
                Updating photo for: <strong className="text-slate-200">{displayTitle}</strong>
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* Active Preview Strip */}
          <div className="bg-[#0B1633]/80 border border-white/10 rounded-2xl p-4 flex flex-col sm:flex-row items-center gap-4">
            <div className="relative w-32 h-28 rounded-xl overflow-hidden shrink-0 border border-white/20 bg-black/40">
              <img
                src={selectedUrl}
                alt="Real Preview"
                className="w-full h-full object-cover"
              />
              <span className="absolute bottom-1 right-1 px-1.5 py-0.2 rounded bg-black/80 text-[9px] font-mono text-lime-400">
                Selected
              </span>
            </div>

            <div className="flex-1 min-w-0 space-y-1 text-center sm:text-left">
              <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400 block">
                Active Selection Preview
              </span>
              <p className="text-xs font-semibold text-white truncate">
                {uploadFileName ? `Uploaded: ${uploadFileName}` : selectedUrl}
              </p>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                This real photo will be applied to the product card, marketplace grid, and detail view.
              </p>
            </div>
          </div>

          {/* Option 1: Suggested Real Photos */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-lime-400" />
                <span>Option 1: Suggested Real Photos for Campus Gear</span>
              </span>
              <span className="text-[11px] text-slate-400">Click to select</span>
            </div>

            {/* Category filter pills */}
            <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategoryFilter(cat)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer shrink-0 ${
                    activeCategoryFilter === cat
                      ? 'bg-lime-400 text-slate-950 font-bold'
                      : 'bg-white/5 hover:bg-white/10 text-slate-300'
                  }`}
                >
                  {cat === 'Stationery & Academic' ? '📐 Calculators & Stationery' : cat}
                </button>
              ))}
            </div>

            {/* Suggestions Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-h-60 overflow-y-auto p-1">
              {filteredSuggestions.map((photo: PhotoPreset) => {
                const isSelected = selectedUrl === photo.url;
                return (
                  <div
                    key={photo.id}
                    onClick={() => {
                      setSelectedUrl(photo.url);
                      setUploadFileName(null);
                    }}
                    className={`relative rounded-xl overflow-hidden border-2 cursor-pointer transition-all duration-200 group bg-slate-900 ${
                      isSelected
                        ? 'border-lime-400 ring-2 ring-lime-400/40'
                        : 'border-white/10 hover:border-white/30'
                    }`}
                  >
                    <div className="aspect-4/3 overflow-hidden">
                      <img
                        src={photo.url}
                        alt={photo.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-2 bg-[#0B1633]/90">
                      <div className="text-[11px] font-bold text-white truncate">
                        {photo.title}
                      </div>
                      <div className="text-[10px] text-slate-400 truncate">
                        {photo.category}
                      </div>
                    </div>
                    {isSelected && (
                      <div className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-lime-400 text-slate-950 flex items-center justify-center font-bold text-xs shadow-md">
                        ✓
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Option 2: Upload Own Photo */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
              <Upload className="w-3.5 h-3.5 text-cyan-400" />
              <span>Option 2: Upload Real Item Photo from Device</span>
            </span>

            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragOver(true);
              }}
              onDragLeave={() => setIsDragOver(false)}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-2xl p-5 text-center transition-colors ${
                isDragOver ? 'border-lime-400 bg-lime-400/10' : 'border-white/15 hover:border-white/30 bg-white/5'
              }`}
            >
              <input
                type="file"
                id="photo-upload-input"
                accept="image/*"
                onChange={handleFileInputChange}
                className="hidden"
              />
              <label htmlFor="photo-upload-input" className="cursor-pointer space-y-1 block">
                <Upload className="w-6 h-6 text-slate-400 mx-auto" />
                <div className="text-xs font-semibold text-slate-200">
                  Click to browse or drag and drop your photo here
                </div>
                <div className="text-[11px] text-slate-500">
                  Supports PNG, JPG, WEBP (Max 10MB)
                </div>
              </label>
            </div>
          </div>

          {/* Option 3: Direct URL */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
              <Link2 className="w-3.5 h-3.5 text-slate-400" />
              <span>Option 3: Paste Direct Image URL</span>
            </span>
            <div className="flex gap-2">
              <input
                type="url"
                value={customUrlInput}
                onChange={(e) => setCustomUrlInput(e.target.value)}
                placeholder="https://images.unsplash.com/photo-..."
                className="flex-1 bg-white/5 border border-white/15 rounded-xl px-3.5 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500"
              />
              <button
                type="button"
                onClick={handleApplyCustomUrl}
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-xs transition-colors cursor-pointer"
              >
                Apply URL
              </button>
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-white/10 bg-[#0B1633]/60 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            Cancel
          </button>

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setSelectedUrl(currentImageUrl);
                setUploadFileName(null);
              }}
              className="px-3 py-1.5 rounded-lg text-slate-400 hover:text-white text-xs flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Reset</span>
            </button>
            <button
              onClick={handleSave}
              className="px-6 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold text-xs shadow-md transition-all cursor-pointer flex items-center gap-1.5"
            >
              <Check className="w-4 h-4" />
              <span>Save & Update Photo</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
