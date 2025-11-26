import React from 'react';
import { Sparkles, Users, Palette, Image, FileText } from 'lucide-react';
import { ProjectConfig } from '../types';

interface ConfigPanelProps {
  config: ProjectConfig;
  onChange: (config: Partial<ProjectConfig>) => void;
}

const ConfigPanel: React.FC<ConfigPanelProps> = ({ config, onChange }) => {
  const densityLabels = {
    1: 'Acadêmico',
    2: 'Ilustrado',
    3: 'Balanceado',
    4: 'Rico',
    5: 'Revista'
  };

  const audiencePresets = [
    { label: 'Corporativo', value: 'Executivos e empresários, 30-50 anos, buscando produtividade' },
    { label: 'Bem-Estar Premium', value: 'Mulheres 40+, classe A, interessadas em saúde e bem-estar' },
    { label: 'Tech/Gamer', value: 'Jovens 18-30, entusiastas de tecnologia e games' },
    { label: 'Acadêmico', value: 'Estudantes e professores universitários' },
  ];

  return (
    <div className="w-96 bg-white border-r border-slate-200 h-screen overflow-y-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
          <Sparkles className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-900">NeuroLayout</h2>
          <p className="text-xs text-slate-500">Design Generativo v1.0</p>
        </div>
      </div>

      {/* Público-Alvo */}
      <div className="space-y-3">
        <label className="flex items-center gap-2 text-sm font-semibold text-slate-700">
          <Users className="w-4 h-4" />
          Público-Alvo
        </label>
        <div className="grid grid-cols-2 gap-2 mb-3">
          {audiencePresets.map((preset) => (
            <button
              key={preset.label}
              onClick={() => onChange({ targetAudience: preset.value })}
              className="px-3 py-2 text-xs font-medium rounded-lg border-2 border-slate-200 hover:border-purple-500 hover:bg-purple-50 transition-all"
            >
              {preset.label}
            </button>
          ))}
        </div>
        <textarea
          value={config.targetAudience}
          onChange={(e) => onChange({ targetAudience: e.target.value })}
          placeholder="Ex: Mulheres empreendedoras de 25-35 anos..."
          className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all resize-none text-sm"
          rows={3}
        />
      </div>

      {/* Diretrizes de Design */}
      <div className="space-y-3">
        <label className="flex items-center gap-2 text-sm font-semibold text-slate-700">
          <Palette className="w-4 h-4" />
          Diretrizes de Design
        </label>
        <textarea
          value={config.designGuidelines}
          onChange={(e) => onChange({ designGuidelines: e.target.value })}
          placeholder="Ex: Minimalista, tons pastéis, fonte serifada..."
          className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all resize-none text-sm"
          rows={3}
        />
      </div>

      {/* Densidade Visual */}
      <div className="space-y-4">
        <label className="flex items-center gap-2 text-sm font-semibold text-slate-700">
          <Image className="w-4 h-4" />
          Densidade Visual
        </label>
        
        <div className="space-y-2">
          <input
            type="range"
            min="1"
            max="5"
            step="1"
            value={config.visualDensity}
            onChange={(e) => onChange({ visualDensity: parseInt(e.target.value) })}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer slider"
            style={{
              background: `linear-gradient(to right, #a855f7 0%, #a855f7 ${(config.visualDensity - 1) * 25}%, #e2e8f0 ${(config.visualDensity - 1) * 25}%, #e2e8f0 100%)`
            }}
          />
          
          <div className="flex justify-between text-xs text-slate-500">
            <span>1</span>
            <span>2</span>
            <span>3</span>
            <span>4</span>
            <span>5</span>
          </div>
          
          <div className="text-center p-3 bg-purple-50 rounded-lg border border-purple-200">
            <div className="text-2xl font-bold text-purple-600">{config.visualDensity}</div>
            <div className="text-sm font-medium text-purple-700">
              {densityLabels[config.visualDensity as keyof typeof densityLabels]}
            </div>
          </div>
        </div>
      </div>

      {/* Info Card */}
      <div className="p-4 bg-slate-50 rounded-lg border border-slate-200 space-y-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
          <FileText className="w-4 h-4" />
          Como Funciona
        </div>
        <ul className="text-xs text-slate-600 space-y-1 leading-relaxed">
          <li>• <strong>Densidade 1-2:</strong> Foco em texto, ideal para conteúdo técnico</li>
          <li>• <strong>Densidade 3:</strong> Equilíbrio perfeito entre texto e visual</li>
          <li>• <strong>Densidade 4-5:</strong> Estilo revista, máximo engajamento visual</li>
        </ul>
      </div>

      <style>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: linear-gradient(135deg, #a855f7 0%, #ec4899 100%);
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(168, 85, 247, 0.4);
        }
        
        .slider::-moz-range-thumb {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: linear-gradient(135deg, #a855f7 0%, #ec4899 100%);
          cursor: pointer;
          border: none;
          box-shadow: 0 2px 8px rgba(168, 85, 247, 0.4);
        }
      `}</style>
    </div>
  );
};

export default ConfigPanel;
