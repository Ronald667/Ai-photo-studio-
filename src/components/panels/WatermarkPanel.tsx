import React, { useState, useRef } from 'react';
import { Shield, Sparkles, Upload, Type, Sliders, MapPin, Check } from 'lucide-react';

interface WatermarkPanelProps {
  currentImageUrl: string | null;
  onApplyWatermark: (
    type: 'text' | 'logo',
    content: string,
    placement: 'ai' | 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left' | 'center',
    opacity: number,
    fontSize: number
  ) => void;
  isProcessing: boolean;
}

export const WatermarkPanel: React.FC<WatermarkPanelProps> = ({
  currentImageUrl,
  onApplyWatermark,
  isProcessing,
}) => {
  const [watermarkType, setWatermarkType] = useState<'text' | 'logo'>('text');
  const [textContent, setTextContent] = useState<string>('© 2026 AI Photo Studio • All Rights Reserved');
  const [logoImage, setLogoImage] = useState<string | null>(null);
  const [placement, setPlacement] = useState<'ai' | 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left' | 'center'>('ai');
  const [opacity, setOpacity] = useState<number>(0.75);
  const [fontSize, setFontSize] = useState<number>(18);

  const logoFileRef = useRef<HTMLInputElement>(null);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      if (typeof event.target?.result === 'string') {
        setLogoImage(event.target.result);
        setWatermarkType('logo');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleApply = () => {
    const content = watermarkType === 'text' ? textContent : logoImage;
    if (!content) return;
    onApplyWatermark(watermarkType, content, placement, opacity, fontSize);
  };

  return (
    <div className="flex flex-col h-full overflow-y-auto p-4 space-y-4">
      <div>
        <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-1 flex items-center gap-1.5">
          <Shield className="w-3.5 h-3.5 text-indigo-400" />
          <span>AI Content-Aware Watermarking</span>
        </h3>
        <p className="text-[11px] text-neutral-400 leading-relaxed">
          Automatically detect the optimal, clutter-free position in your image to blend a custom text signature or logo.
        </p>
      </div>

      {/* Watermark Type Selector */}
      <div className="grid grid-cols-2 gap-1.5 bg-neutral-900 p-1 rounded-xl border border-neutral-800">
        <button
          type="button"
          onClick={() => setWatermarkType('text')}
          className={`py-2 rounded-lg text-xs font-semibold flex items-center justify-center space-x-1.5 transition-all ${
            watermarkType === 'text' ? 'bg-indigo-600 text-white shadow' : 'text-neutral-400 hover:text-white'
          }`}
        >
          <Type className="w-3.5 h-3.5" />
          <span>Text Signature</span>
        </button>
        <button
          type="button"
          onClick={() => setWatermarkType('logo')}
          className={`py-2 rounded-lg text-xs font-semibold flex items-center justify-center space-x-1.5 transition-all ${
            watermarkType === 'logo' ? 'bg-indigo-600 text-white shadow' : 'text-neutral-400 hover:text-white'
          }`}
        >
          <Upload className="w-3.5 h-3.5" />
          <span>Custom Logo</span>
        </button>
      </div>

      {/* Content Input (Text or Logo Upload) */}
      {watermarkType === 'text' ? (
        <div className="space-y-1.5">
          <label className="text-[11px] font-semibold text-neutral-300">Signature Text</label>
          <input
            type="text"
            value={textContent}
            onChange={(e) => setTextContent(e.target.value)}
            placeholder="e.g. © Your Name or Studio"
            className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-indigo-500"
          />
        </div>
      ) : (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-neutral-300">Logo Image</span>
            <button
              type="button"
              onClick={() => logoFileRef.current?.click()}
              className="text-[10px] text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
            >
              <Upload className="w-2.5 h-2.5" />
              <span>Upload Logo</span>
            </button>
            <input
              ref={logoFileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleLogoUpload}
            />
          </div>
          <div className="relative h-20 rounded-xl border border-neutral-800 bg-neutral-900 overflow-hidden flex items-center justify-center">
            {logoImage ? (
              <img src={logoImage} alt="Logo" className="max-h-16 object-contain" />
            ) : (
              <div className="text-center p-2">
                <Upload className="w-5 h-5 text-neutral-600 mx-auto mb-1" />
                <span className="text-[10px] text-neutral-500">Upload PNG/JPG logo</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Placement Strategy */}
      <div className="space-y-2">
        <label className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider block flex items-center gap-1">
          <MapPin className="w-3 h-3 text-indigo-400" />
          <span>Placement & Composition Strategy</span>
        </label>
        
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setPlacement('ai')}
            className={`p-2.5 rounded-xl border text-left flex items-center justify-between transition-all ${
              placement === 'ai'
                ? 'border-indigo-500 bg-indigo-500/10 text-indigo-300 shadow-sm ring-1 ring-indigo-500/50'
                : 'border-neutral-800 bg-neutral-900/50 text-neutral-300 hover:bg-neutral-900'
            }`}
          >
            <div>
              <div className="text-xs font-semibold flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-pink-400" />
                <span>AI Optimal</span>
              </div>
              <p className="text-[10px] text-neutral-400 mt-0.5">Content-aware low-salience placement</p>
            </div>
            {placement === 'ai' && <Check className="w-3.5 h-3.5 text-indigo-400" />}
          </button>

          {[
            { id: 'bottom-right', label: 'Bottom Right' },
            { id: 'bottom-left', label: 'Bottom Left' },
            { id: 'top-right', label: 'Top Right' },
            { id: 'center', label: 'Center Subtle' },
          ].map((pos) => {
            const isSelected = placement === pos.id;
            return (
              <button
                key={pos.id}
                type="button"
                onClick={() => setPlacement(pos.id as any)}
                className={`p-2 rounded-xl border text-left flex items-center justify-between transition-all ${
                  isSelected
                    ? 'border-indigo-500 bg-neutral-900 text-white ring-1 ring-indigo-500/50'
                    : 'border-neutral-800 bg-neutral-900/50 text-neutral-400 hover:bg-neutral-900 hover:text-white'
                }`}
              >
                <span className="text-xs font-medium">{pos.label}</span>
                {isSelected && <Check className="w-3.5 h-3.5 text-indigo-400" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Opacity & Scale Sliders */}
      <div className="space-y-3 bg-neutral-900/60 p-3 rounded-xl border border-neutral-800">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-[11px] font-semibold text-neutral-300 flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5 text-indigo-400" />
              <span>Watermark Opacity</span>
            </label>
            <span className="text-xs font-bold text-indigo-400">{Math.round(opacity * 100)}%</span>
          </div>
          <input
            type="range"
            min="0.2"
            max="1.0"
            step="0.05"
            value={opacity}
            onChange={(e) => setOpacity(parseFloat(e.target.value))}
            className="w-full accent-indigo-500 cursor-pointer"
          />
        </div>

        {watermarkType === 'text' && (
          <div className="space-y-1.5 pt-1 border-t border-neutral-800">
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-semibold text-neutral-300">Font Size</label>
              <span className="text-xs font-bold text-indigo-400">{fontSize}px</span>
            </div>
            <input
              type="range"
              min="12"
              max="36"
              step="1"
              value={fontSize}
              onChange={(e) => setFontSize(parseInt(e.target.value, 10))}
              className="w-full accent-indigo-500 cursor-pointer"
            />
          </div>
        )}
      </div>

      {/* Action Button */}
      <button
        type="button"
        id="apply-watermark-btn"
        onClick={handleApply}
        disabled={isProcessing || !currentImageUrl || (!textContent && !logoImage)}
        className="w-full py-3 rounded-xl font-semibold text-xs text-white bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-600 hover:from-indigo-400 hover:to-pink-500 shadow-lg shadow-indigo-600/25 transition-all flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Sparkles className="w-4 h-4" />
        <span>{isProcessing ? 'Applying AI Watermark...' : 'Embed AI Watermark'}</span>
      </button>
    </div>
  );
};
