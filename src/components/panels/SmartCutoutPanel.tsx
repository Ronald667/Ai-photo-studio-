import React, { useState, useRef } from 'react';
import { Scissors, Sparkles, Upload, Palette, Layers, Sliders, Check } from 'lucide-react';

interface SmartCutoutPanelProps {
  currentImageUrl: string | null;
  onApplySmartCutout: (
    bgType: 'solid' | 'gradient' | 'image' | 'transparent',
    bgValue: string,
    feather: number,
    prompt: string
  ) => void;
  isProcessing: boolean;
}

const SOLID_COLORS = [
  { name: 'Transparent / None', value: 'transparent', css: 'bg-transparent border-dashed border-neutral-700' },
  { name: 'Pure White', value: '#FFFFFF', css: 'bg-white' },
  { name: 'Midnight Black', value: '#0A0A0A', css: 'bg-neutral-950' },
  { name: 'Studio Gray', value: '#262626', css: 'bg-neutral-800' },
  { name: 'Electric Blue', value: '#3B82F6', css: 'bg-blue-500' },
  { name: 'Vibrant Pink', value: '#EC4899', css: 'bg-pink-500' },
  { name: 'Emerald Green', value: '#10B981', css: 'bg-emerald-500' },
];

const GRADIENT_PRESETS = [
  { name: 'Sunset Glow', value: 'linear-gradient(135deg, #FF7E5F 0%, #FEB47B 100%)', css: 'from-orange-400 to-amber-300' },
  { name: 'Neon Purple', value: 'linear-gradient(135deg, #667EEA 0%, #764BA2 100%)', css: 'from-indigo-500 to-purple-600' },
  { name: 'Ocean Breeze', value: 'linear-gradient(135deg, #2AF598 0%, #009EFD 100%)', css: 'from-emerald-400 to-cyan-500' },
  { name: 'Cyberpunk Synth', value: 'linear-gradient(135deg, #F857A6 0%, #FF5858 100%)', css: 'from-pink-500 to-rose-500' },
  { name: 'Dark Luxe', value: 'linear-gradient(135deg, #141E30 0%, #243B55 100%)', css: 'from-slate-900 to-slate-800' },
];

export const SmartCutoutPanel: React.FC<SmartCutoutPanelProps> = ({
  currentImageUrl,
  onApplySmartCutout,
  isProcessing,
}) => {
  const [bgType, setBgType] = useState<'solid' | 'gradient' | 'image' | 'transparent'>('solid');
  const [selectedColor, setSelectedColor] = useState<string>('#FFFFFF');
  const [selectedGradient, setSelectedGradient] = useState<string>(GRADIENT_PRESETS[1].value);
  const [customBgImage, setCustomBgImage] = useState<string | null>(null);
  const [feather, setFeather] = useState<number>(2);
  const [prompt, setPrompt] = useState<string>('');

  const bgImageFileRef = useRef<HTMLInputElement>(null);

  const handleBgImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      if (typeof event.target?.result === 'string') {
        setCustomBgImage(event.target.result);
        setBgType('image');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleApply = () => {
    let bgValue = selectedColor;
    if (bgType === 'gradient') bgValue = selectedGradient;
    if (bgType === 'image' && customBgImage) bgValue = customBgImage;
    if (bgType === 'transparent') bgValue = 'transparent';

    onApplySmartCutout(bgType, bgValue, feather, prompt.trim());
  };

  return (
    <div className="flex flex-col h-full overflow-y-auto p-4 space-y-4">
      <div>
        <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-1 flex items-center gap-1.5">
          <Scissors className="w-3.5 h-3.5 text-indigo-400" />
          <span>Smart Foreground Cutout</span>
        </h3>
        <p className="text-[11px] text-neutral-400 leading-relaxed">
          AI automatically detects and extracts the primary foreground object with refined edges, replacing the background.
        </p>
      </div>

      {/* Background Type Selection */}
      <div className="space-y-2">
        <label className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider block">
          Replacement Background
        </label>
        <div className="grid grid-cols-4 gap-1.5 bg-neutral-900 p-1 rounded-xl border border-neutral-800">
          <button
            type="button"
            onClick={() => setBgType('solid')}
            className={`py-1.5 rounded-lg text-[11px] font-semibold transition-all ${
              bgType === 'solid' ? 'bg-indigo-600 text-white shadow' : 'text-neutral-400 hover:text-white'
            }`}
          >
            Solid Color
          </button>
          <button
            type="button"
            onClick={() => setBgType('gradient')}
            className={`py-1.5 rounded-lg text-[11px] font-semibold transition-all ${
              bgType === 'gradient' ? 'bg-indigo-600 text-white shadow' : 'text-neutral-400 hover:text-white'
            }`}
          >
            Gradient
          </button>
          <button
            type="button"
            onClick={() => setBgType('image')}
            className={`py-1.5 rounded-lg text-[11px] font-semibold transition-all ${
              bgType === 'image' ? 'bg-indigo-600 text-white shadow' : 'text-neutral-400 hover:text-white'
            }`}
          >
            Custom Image
          </button>
          <button
            type="button"
            onClick={() => setBgType('transparent')}
            className={`py-1.5 rounded-lg text-[11px] font-semibold transition-all ${
              bgType === 'transparent' ? 'bg-indigo-600 text-white shadow' : 'text-neutral-400 hover:text-white'
            }`}
          >
            Transparent
          </button>
        </div>
      </div>

      {/* Solid Color Options */}
      {bgType === 'solid' && (
        <div className="space-y-2">
          <span className="text-[10px] text-neutral-400 uppercase tracking-wider block">Select Color</span>
          <div className="flex flex-wrap gap-2">
            {SOLID_COLORS.map((col) => {
              const isSelected = selectedColor === col.value && bgType === 'solid';
              return (
                <button
                  key={col.value}
                  type="button"
                  onClick={() => setSelectedColor(col.value)}
                  title={col.name}
                  className={`w-8 h-8 rounded-full border-2 transition-all flex items-center justify-center ${col.css} ${
                    isSelected ? 'border-indigo-400 scale-110 shadow-lg' : 'border-neutral-700 hover:border-neutral-500'
                  }`}
                >
                  {isSelected && <Check className={`w-3.5 h-3.5 ${col.value === '#FFFFFF' ? 'text-black' : 'text-white'}`} />}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Gradient Options */}
      {bgType === 'gradient' && (
        <div className="space-y-2">
          <span className="text-[10px] text-neutral-400 uppercase tracking-wider block">Select Gradient</span>
          <div className="grid grid-cols-2 gap-2">
            {GRADIENT_PRESETS.map((grad) => {
              const isSelected = selectedGradient === grad.value;
              return (
                <button
                  key={grad.name}
                  type="button"
                  onClick={() => setSelectedGradient(grad.value)}
                  className={`p-2 rounded-xl border text-left flex items-center justify-between transition-all ${
                    isSelected ? 'border-indigo-500 bg-neutral-900 ring-1 ring-indigo-500/50' : 'border-neutral-800 bg-neutral-900/50 hover:bg-neutral-900'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <div className={`w-6 h-6 rounded-lg bg-gradient-to-r ${grad.css}`} />
                    <span className="text-xs font-medium text-white">{grad.name}</span>
                  </div>
                  {isSelected && <Check className="w-3.5 h-3.5 text-indigo-400" />}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Custom Background Image Options */}
      {bgType === 'image' && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-neutral-400 uppercase tracking-wider block">Background Image</span>
            <button
              type="button"
              onClick={() => bgImageFileRef.current?.click()}
              className="text-[10px] text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
            >
              <Upload className="w-2.5 h-2.5" />
              <span>Upload BG</span>
            </button>
            <input
              ref={bgImageFileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleBgImageUpload}
            />
          </div>
          <div className="relative h-24 rounded-xl border border-neutral-800 bg-neutral-900 overflow-hidden flex items-center justify-center">
            {customBgImage ? (
              <img src={customBgImage} alt="Background" className="w-full h-full object-cover" />
            ) : (
              <div className="text-center p-3">
                <Upload className="w-5 h-5 text-neutral-600 mx-auto mb-1" />
                <span className="text-[10px] text-neutral-500">Upload background photo</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Edge Refinement & Feathering */}
      <div className="space-y-2 bg-neutral-900/60 p-3 rounded-xl border border-neutral-800">
        <div className="flex items-center justify-between">
          <label className="text-[11px] font-semibold text-neutral-300 flex items-center gap-1.5">
            <Sliders className="w-3.5 h-3.5 text-indigo-400" />
            <span>Edge Feathering & Refinement</span>
          </label>
          <span className="text-xs font-bold text-indigo-400">{feather}px</span>
        </div>
        <input
          type="range"
          min="0"
          max="8"
          step="1"
          value={feather}
          onChange={(e) => setFeather(parseInt(e.target.value, 10))}
          className="w-full accent-indigo-500 cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-neutral-500">
          <span>Crisp Sharp</span>
          <span>Smooth Blend</span>
        </div>
      </div>

      {/* Optional Prompt */}
      <div className="space-y-1.5">
        <label className="text-[11px] font-semibold text-neutral-300">Object Detection Hints (Optional)</label>
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g. Isolate person precisely, remove complex background"
          className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-indigo-500"
        />
      </div>

      {/* Action Button */}
      <button
        type="button"
        id="apply-smart-cutout-btn"
        onClick={handleApply}
        disabled={isProcessing || !currentImageUrl}
        className="w-full py-3 rounded-xl font-semibold text-xs text-white bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-600 hover:from-indigo-400 hover:to-pink-500 shadow-lg shadow-indigo-600/25 transition-all flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Sparkles className="w-4 h-4" />
        <span>{isProcessing ? 'Extracting Foreground...' : 'Execute Smart Cutout & Replace BG'}</span>
      </button>
    </div>
  );
};
