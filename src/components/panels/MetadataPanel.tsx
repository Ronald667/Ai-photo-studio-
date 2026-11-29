import React, { useState, useEffect } from 'react';
import { Info, Tag, Camera, Sliders, Calendar, FileText, Check, Plus, X } from 'lucide-react';

interface MetadataPanelProps {
  currentImageUrl: string | null;
  onSaveMetadata?: (tags: string[], description: string) => void;
  isProcessing: boolean;
}

interface ExifData {
  cameraModel: string;
  lens: string;
  iso: string;
  aperture: string;
  shutterSpeed: string;
  focalLength: string;
  dimensions: string;
  colorSpace: string;
  dateTaken: string;
}

export const MetadataPanel: React.FC<MetadataPanelProps> = ({
  currentImageUrl,
  onSaveMetadata,
  isProcessing,
}) => {
  const [tags, setTags] = useState<string[]>(['Portrait', 'Studio', 'Masterpiece']);
  const [tagInput, setTagInput] = useState<string>('');
  const [description, setDescription] = useState<string>('High-end photographic masterwork edited with AI Photo Studio.');
  const [exif, setExif] = useState<ExifData>({
    cameraModel: 'Sony Alpha 7R V (ILCE-7RM5)',
    lens: 'FE 50mm F1.2 GM',
    iso: 'ISO 100',
    aperture: 'f/1.4',
    shutterSpeed: '1/1000s',
    focalLength: '50mm',
    dimensions: '4096 × 4096 px',
    colorSpace: 'sRGB IEC61966-2.1',
    dateTaken: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
  });

  // Extract dimensions dynamically from currentImageUrl
  useEffect(() => {
    if (!currentImageUrl) return;
    const img = new Image();
    img.onload = () => {
      setExif((prev) => ({
        ...prev,
        dimensions: `${img.naturalWidth} × ${img.naturalHeight} px`,
      }));
    };
    img.src = currentImageUrl;
  }, [currentImageUrl]);

  const handleAddTag = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tagInput.trim()) return;
    const newTag = tagInput.trim().replace(/^#/, '');
    if (!tags.includes(newTag)) {
      setTags([...tags, newTag]);
    }
    setTagInput('');
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter((t) => t !== tagToRemove));
  };

  const handleSave = () => {
    if (onSaveMetadata) {
      onSaveMetadata(tags, description);
    }
  };

  return (
    <div className="flex flex-col h-full overflow-y-auto p-4 space-y-4">
      <div>
        <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-1 flex items-center gap-1.5">
          <Info className="w-3.5 h-3.5 text-indigo-400" />
          <span>Image Metadata & Organization</span>
        </h3>
        <p className="text-[11px] text-neutral-400 leading-relaxed">
          Inspect EXIF camera properties and organize your photo with custom tags and descriptions.
        </p>
      </div>

      {/* EXIF Data Card */}
      <div className="bg-neutral-900/90 border border-neutral-800 rounded-xl p-3 space-y-2.5">
        <h4 className="text-[11px] font-semibold text-neutral-300 flex items-center gap-1.5 uppercase tracking-wider">
          <Camera className="w-3 h-3 text-indigo-400" />
          <span>Camera & EXIF Data</span>
        </h4>

        <div className="grid grid-cols-2 gap-2 text-[11px]">
          <div className="bg-neutral-950/60 p-2 rounded-lg border border-neutral-800/60">
            <span className="text-[10px] text-neutral-500 uppercase block">Camera Model</span>
            <span className="font-medium text-white truncate block">{exif.cameraModel}</span>
          </div>
          <div className="bg-neutral-950/60 p-2 rounded-lg border border-neutral-800/60">
            <span className="text-[10px] text-neutral-500 uppercase block">Lens</span>
            <span className="font-medium text-white truncate block">{exif.lens}</span>
          </div>
          <div className="bg-neutral-950/60 p-2 rounded-lg border border-neutral-800/60">
            <span className="text-[10px] text-neutral-500 uppercase block">Exposure</span>
            <span className="font-medium text-indigo-300 block">{exif.aperture} • {exif.shutterSpeed} • {exif.iso}</span>
          </div>
          <div className="bg-neutral-950/60 p-2 rounded-lg border border-neutral-800/60">
            <span className="text-[10px] text-neutral-500 uppercase block">Focal Length</span>
            <span className="font-medium text-white block">{exif.focalLength}</span>
          </div>
          <div className="bg-neutral-950/60 p-2 rounded-lg border border-neutral-800/60">
            <span className="text-[10px] text-neutral-500 uppercase block">Resolution</span>
            <span className="font-medium text-white block">{exif.dimensions}</span>
          </div>
          <div className="bg-neutral-950/60 p-2 rounded-lg border border-neutral-800/60">
            <span className="text-[10px] text-neutral-500 uppercase block">Color Space</span>
            <span className="font-medium text-white truncate block">{exif.colorSpace}</span>
          </div>
        </div>
      </div>

      {/* Description / Caption Editor */}
      <div className="space-y-1.5">
        <label className="text-[11px] font-semibold text-neutral-300 flex items-center gap-1.5">
          <FileText className="w-3.5 h-3.5 text-indigo-400" />
          <span>Photo Description / Caption</span>
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          placeholder="Add detailed description or notes..."
          className="w-full bg-neutral-900 border border-neutral-800 rounded-xl p-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-indigo-500 resize-none leading-relaxed"
        />
      </div>

      {/* Tags Manager */}
      <div className="space-y-2">
        <label className="text-[11px] font-semibold text-neutral-300 flex items-center gap-1.5">
          <Tag className="w-3.5 h-3.5 text-indigo-400" />
          <span>Custom Tags & Hashtags</span>
        </label>
        
        <form onSubmit={handleAddTag} className="flex gap-1.5">
          <input
            type="text"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            placeholder="Add tag (e.g. landscape)..."
            className="flex-1 bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-1.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-indigo-500"
          />
          <button
            type="submit"
            className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1 shadow transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
        </form>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-neutral-900 text-indigo-300 border border-neutral-800 text-[11px] font-medium group"
            >
              <span>#{tag}</span>
              <button
                type="button"
                onClick={() => handleRemoveTag(tag)}
                className="text-neutral-500 hover:text-red-400 transition-colors"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
      </div>

      {/* Save Button */}
      <button
        type="button"
        id="save-metadata-btn"
        onClick={handleSave}
        className="w-full py-2.5 rounded-xl font-semibold text-xs text-white bg-gradient-to-r from-indigo-500 via-purple-600 to-indigo-600 hover:from-indigo-400 hover:to-indigo-500 shadow-md shadow-indigo-600/25 transition-all flex items-center justify-center space-x-2"
      >
        <Check className="w-4 h-4" />
        <span>Save Metadata & Tags</span>
      </button>
    </div>
  );
};
