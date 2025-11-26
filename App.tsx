import { useState } from 'react';
import ConfigPanel from './components/ConfigPanel';
import ContentEditor from './components/ContentEditor';
import { PreviewPanel } from './components/PreviewPanel';
import { analyzeContent } from './engine/contentAnalyzer';
import { generateDesignSystem } from './engine/themeEngine';
import { generateLayout } from './engine/layoutGenerator';
import type { Config } from './types';

function App() {
  const [config, setConfig] = useState<Config>({
    audience: 'corporativo',
    guidelines: 'clean',
    density: 3,
  });

  const [content, setContent] = useState(`# Jejum Intermitente: Guia Completo

## O Que É o Jejum Intermitente?

O jejum intermitente não é uma dieta, mas sim um padrão alimentar. Ele alterna entre períodos de alimentação e jejum de forma programada.

### Principais Métodos

- **16/8:** Jejum de 16 horas, alimentação em 8 horas
- **5:2:** 5 dias normais, 2 dias com restrição calórica
- **24h:** Jejum completo 1-2x por semana

> "O jejum intermitente não é sobre o que você come, mas quando você come."

## Benefícios Científicos

1. Perda de peso sustentável
2. Melhora na sensibilidade à insulina
3. Aumento da autofagia celular
4. Redução de inflamações

---

**Importante:** Consulte um médico antes de iniciar qualquer protocolo de jejum.`);

  const structuredContent = analyzeContent(content);
  const designSystem = generateDesignSystem(config);
  const htmlOutput = generateLayout(structuredContent, designSystem, config);

  return (
    <>
      {/* BANNER DE TESTE - VERMELHO GIGANTE */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 99999,
        background: 'red',
        color: 'white',
        padding: '20px',
        fontSize: '30px',
        fontWeight: 'bold',
        textAlign: 'center',
        boxShadow: '0 4px 6px rgba(0,0,0,0.3)'
      }}>
        🚨 TESTE: Arquivo está sendo lido! Role para baixo! 🚨
      </div>

      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50" style={{paddingTop: '80px'}}>
        <div className="container mx-auto px-4 py-6">
          <header className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl flex items-center justify-center">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">NeuroLayout 🔥</h1>
                <p className="text-sm text-gray-600">Design Generativo v1.0</p>
              </div>
            </div>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1" style={{height: '700px'}}>
              <ConfigPanel config={config} onChange={setConfig} />
            </div>

            <div className="lg:col-span-1" style={{height: '700px'}}>
              <ContentEditor content={content} onChange={setContent} />
            </div>

            <div className="lg:col-span-1" style={{height: '700px'}}>
              <PreviewPanel htmlContent={htmlOutput} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
