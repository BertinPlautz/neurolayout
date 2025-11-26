import React from 'react';
import { FileText, Upload, Sparkles } from 'lucide-react';

interface ContentEditorProps {
  content: string;
  onChange: (content: string) => void;
  onGenerate: () => void;
  isGenerating: boolean;
}

const ContentEditor: React.FC<ContentEditorProps> = ({ 
  content, 
  onChange, 
  onGenerate,
  isGenerating 
}) => {
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result as string;
        onChange(text);
      };
      reader.readAsText(file);
    }
  };

  const exampleContent = `# Jejum Intermitente: Guia Completo

## O Que É o Jejum Intermitente?

O jejum intermitente não é uma dieta, mas sim um padrão alimentar. Ele alterna entre períodos de alimentação e jejum de forma programada.

### Principais Métodos

- **16/8:** Jejum de 16 horas, alimentação em 8 horas
- **5:2:** 5 dias normais, 2 dias com restrição calórica
- **Eat-Stop-Eat:** Jejum completo de 24h, 1-2x por semana

## Benefícios Cientificamente Comprovados

💡 Estudos recentes mostram que o jejum intermitente pode melhorar significativamente marcadores de saúde metabólica.

> "O jejum intermitente é uma das ferramentas mais poderosas para longevidade e saúde cerebral." - Dr. David Sinclair

⚠️ Importante: Consulte sempre um profissional de saúde antes de iniciar qualquer protocolo de jejum.

## Como Começar

### Semana 1: Adaptação
Comece gradualmente. Inicie com um jejum de 12 horas (ex: jantar às 20h, café da manhã às 8h).

### Semana 2-4: Progressão
Estenda o período de jejum para 14-16 horas conforme seu corpo se adapta.

✅ Dica: Beba bastante água durante o jejum para manter a hidratação e controlar a fome.`;

  return (
    <div className="flex-1 flex flex-col bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <FileText className="w-5 h-5 text-slate-600" />
          <h3 className="text-lg font-semibold text-slate-900">Conteúdo do Documento</h3>
        </div>
        
        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg cursor-pointer transition-colors">
            <Upload className="w-4 h-4" />
            <span className="text-sm font-medium">Upload .txt</span>
            <input 
              type="file" 
              accept=".txt,.md" 
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>
          
          <button
            onClick={onGenerate}
            disabled={isGenerating || !content.trim()}
            className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:from-slate-400 disabled:to-slate-400 text-white rounded-lg transition-all shadow-lg shadow-purple-500/30 disabled:shadow-none font-medium"
          >
            <Sparkles className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
            {isGenerating ? 'Gerando...' : 'Gerar Layout'}
          </button>
        </div>
      </div>

      {/* Editor Area */}
      <div className="flex-1 p-8 overflow-hidden">
        <div className="h-full bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
          <div className="border-b border-slate-200 px-6 py-3 bg-slate-50 flex items-center justify-between">
            <div className="text-sm font-medium text-slate-600">
              Editor de Conteúdo
            </div>
            {!content && (
              <button
                onClick={() => onChange(exampleContent)}
                className="text-xs text-purple-600 hover:text-purple-700 font-medium"
              >
                Carregar Exemplo
              </button>
            )}
          </div>
          
          <textarea
            value={content}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Cole seu conteúdo aqui...

Use Markdown para formatação:
# Título Principal
## Subtítulo
### Sub-subtítulo

- Item de lista
💡 Dica importante
⚠️ Atenção
✅ Sucesso
> Citação"
            className="flex-1 p-6 outline-none resize-none text-slate-700 leading-relaxed font-mono text-sm"
          />
        </div>
      </div>
    </div>
  );
};

export default ContentEditor;
