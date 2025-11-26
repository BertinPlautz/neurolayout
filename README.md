# 🧠 NeuroLayout - Design Generativo para Ebooks/Infoprodutos

## 🎯 O Que É?

**NeuroLayout** é um MicroSaaS revolucionário que transforma texto bruto em Ebooks e Infoprodutos diagramados profissionalmente, usando **IA Generativa** e princípios de **Neurociência da Leitura**.

### ✨ Características Lendárias

- 🎨 **Design Psicográfico Automático**: Analisa o público-alvo e gera paletas de cores + tipografia personalizadas
- 📖 **Layout Adaptativo**: De acadêmico (texto puro) até revista (super visual)
- 🧠 **Componentes Inteligentes**: Transforma automaticamente listas em cards, frases-chave em pull quotes, etc.
- 🚫 **Anti-Viúvas**: CSS inteligente evita linhas órfãs no topo/fundo de páginas
- ⚡ **Preview em Tempo Real**: Veja o resultado instantaneamente

---

## 🚀 Começando

### Instalação

```bash
cd neurolayout
npm install
```

### Executar em Desenvolvimento

```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

---

## 🏗️ Arquitetura do Sistema

### Frontend (React + Tailwind CSS)

```
src/
├── components/
│   ├── ConfigPanel.tsx      # Configurações (público, densidade visual, etc.)
│   ├── ContentEditor.tsx    # Editor de conteúdo Markdown
│   └── PreviewPanel.tsx     # Preview A4 em tempo real
├── engine/
│   ├── themeEngine.ts       # Análise psicográfica + geração de Design System
│   ├── contentAnalyzer.ts   # Parser de Markdown + detecção de tom emocional
│   └── layoutGenerator.ts   # Geração de HTML semântico com Tailwind
├── types.ts                 # TypeScript interfaces
└── App.tsx                  # Componente principal
```

### 🧪 O "Cérebro" - NeuroLayout Engine

O sistema implementa 4 fases de processamento:

#### FASE 1: Análise Psicográfica
```typescript
analyzeAudience(targetAudience: string) → DesignSystem
```
- Detecta perfil do público (corporativo, bem-estar, jovem, acadêmico, etc.)
- Gera automaticamente:
  - Paleta de cores (primária, secundária, acento)
  - Combinação de fontes (heading + body)
  - "Vibe" do design
  - Explicação psicológica das escolhas

**Exemplos de Análise:**

| Público | Cores | Fontes | Vibe |
|---------|-------|--------|------|
| **Corporativo** | Azul marinho + Cinza | Outfit + Inter | Autoridade e Profissionalismo |
| **Mulheres 40+ Premium** | Champagne + Verde Salvia | Playfair Display + Lato | Elegância e Cuidado |
| **Jovem/Gamer** | Roxo Neon + Verde Vibrante | Outfit + Inter | Energia e Inovação |

#### FASE 2: Aplicação de Diretrizes
```typescript
applyDesignGuidelines(baseDesign, guidelines: string) → DesignSystem
```
- Ajusta o design base com palavras-chave do usuário
- "Minimalista" → Paleta neutra
- "Luxo" → Acentos dourados
- "Pastel" → Tons suaves

#### FASE 3: Análise de Conteúdo
```typescript
analyzeContent(text: string) → ContentElement[]
```
- Parser Markdown (H1, H2, H3, listas, citações, callouts)
- Detecção de tom emocional (urgente, positivo, negativo, calmo)
- Identificação de frases-chave (para pull quotes)

#### FASE 4: Geração de HTML
```typescript
generateHTML(elements, designSystem, visualDensity) → string
```
- Transforma elementos em componentes visuais:
  - **H1** → Quebra de página + Título destacado
  - **Parágrafo-chave** → Pull Quote com borda colorida
  - **Lista** → Bullets estilizados ou Cards
  - **Callouts** (💡⚠️✅) → Boxes coloridos com ícones
- Insere placeholders de imagens baseado na densidade visual (1-5)
- Aplica espaçamento e evita viúvas/órfãs

---

## 🎨 Densidade Visual Explicada

| Nível | Nome | Imagens/Página | Uso Ideal |
|-------|------|----------------|-----------|
| **1** | Acadêmico | 0.5 | Artigos científicos, teses |
| **2** | Ilustrado | 1 | Livros técnicos com diagramas |
| **3** | Balanceado | 2 | E-books comerciais padrão |
| **4** | Visualmente Rico | 3 | Revistas, guias ilustrados |
| **5** | Estilo Revista | 4+ | Lookbooks, portfólios visuais |

---

## 🧬 Recursos Avançados

### 1. Detecção de Tom Emocional
O sistema analisa o conteúdo e ajusta o design:
- **Tom Urgente** → Fundo vermelho claro, borda vermelha
- **Tom Positivo** → Fundo verde claro
- **Tom Calmo** → Fundo azul claro

### 2. Componentização Inteligente
```typescript
// Lista comum vira Grid de Cards
["Item 1", "Item 2", "Item 3"]
↓
<div class="grid grid-cols-3 gap-4">
  <div class="card">Item 1</div>
  ...
</div>
```

### 3. Micro-Tipografia
- Largura de linha limitada a 75 caracteres (legibilidade ideal)
- Line-height ajustado por tipo de fonte
- Destaque automático de palavras-chave em negrito

---

## 🔮 Próximos Passos (Roadmap)

### Backend Integração
```javascript
// Chamar API de IA para gerar design
const response = await fetch('/api/generate', {
  method: 'POST',
  body: JSON.stringify({
    text: content,
    audience: targetAudience,
    density: visualDensity
  })
});
```

### Geração de Imagens com IA
```typescript
// Substituir placeholders por imagens reais
const imagePrompts = extractImagePlaceholders(html);
const images = await Promise.all(
  imagePrompts.map(prompt => generateImage(prompt)) // DALL-E 3
);
html = replaceImagePlaceholders(html, images);
```

### Export PDF
```javascript
// Puppeteer para converter HTML → PDF
const browser = await puppeteer.launch();
const page = await browser.newPage();
await page.setContent(html);
await page.pdf({
  path: 'output.pdf',
  format: 'A4',
  printBackground: true
});
```

---

## 🎯 Casos de Uso Reais

### 1. E-book de Bem-Estar
**Input:**
- Público: "Mulheres 40+, classe A, bem-estar"
- Densidade: 4 (Visualmente Rico)
- Conteúdo: Artigo sobre Jejum Intermitente

**Output:**
- Paleta: Champagne + Verde Salvia + Off-white
- Fontes: Playfair Display (serifada elegante) + Lato
- Layout: Cards para "O que comer", boxes dourados para avisos médicos
- Imagens: Mulher madura tomando chá, close de prato saudável

### 2. Guia Técnico Corporativo
**Input:**
- Público: "Executivos, 35-50 anos"
- Densidade: 2 (Ilustrado)
- Conteúdo: Manual de produtividade

**Output:**
- Paleta: Azul marinho + Cinza + Azul claro
- Fontes: Outfit + Inter (sans-serif moderna)
- Layout: Diagramas ocasionais, foco no texto
- Imagens: Mínimas, apenas gráficos essenciais

---

## 🛠️ Stack Tecnológica

- **Frontend:** React 18, TypeScript
- **Styling:** Tailwind CSS 3.3
- **Icons:** Lucide React
- **Build:** Vite 5
- **Fonts:** Google Fonts (Inter, Outfit, Playfair Display, Lato)

---

## 📄 Licença

Este é um projeto educacional/MVP. Use livremente para estudo e desenvolvimento.

---

## 🧠 Filosofia de Design

> "O design não é sobre fazer bonito. É sobre criar uma experiência de leitura viciante, fluida e adaptada neuro-cientificamente ao público-alvo."  
> — NeuroLayout Engine v1.0

---

## 🤝 Contribuindo

Pull requests são bem-vindos! Para mudanças grandes, abra uma issue primeiro.

---

**Feito com 🧠 + ⚡ por um Arquiteto de Software obcecado por IA e Design**
