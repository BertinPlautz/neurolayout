# 🚀 GUIA DE INSTALAÇÃO - NEUROLAYOUT

## 📋 Pré-requisitos

- **Node.js** 18+ (recomendado 20.x)
- **npm** ou **yarn**
- Editor de código (VS Code recomendado)

---

## ⚡ Instalação Rápida (Frontend)

### 1. Clone/Extraia o Projeto

```bash
cd neurolayout
```

### 2. Instale as Dependências

```bash
npm install
```

Isso irá instalar:
- React 18
- Tailwind CSS 3.3
- Vite 5
- TypeScript
- Lucide React (ícones)

### 3. Execute o Projeto

```bash
npm run dev
```

### 4. Abra no Navegador

Acesse: **http://localhost:3000**

---

## 🎨 Testando o MVP

### Cenário de Teste 1: E-book de Bem-Estar

1. **Público-Alvo:**
   ```
   Mulheres empreendedoras de 40+, classe A, interessadas em saúde e bem-estar
   ```

2. **Diretrizes de Design:**
   ```
   Minimalista, tons pastéis, elegante, científico mas acessível
   ```

3. **Densidade Visual:** `4` (Visualmente Rico)

4. **Conteúdo:** Clique em "Carregar Exemplo" ou cole:
   ```markdown
   # Jejum Intermitente: Guia Completo

   ## O Que É o Jejum Intermitente?

   O jejum intermitente não é uma dieta, mas sim um padrão alimentar...
   ```

5. Clique em **"Gerar Layout"**

### Cenário de Teste 2: Manual Corporativo

1. **Público-Alvo:**
   ```
   Executivos e empresários, 30-50 anos, buscando produtividade
   ```

2. **Diretrizes:** `Profissional, autoridade, confiável`

3. **Densidade:** `2` (Ilustrado)

4. Cole conteúdo sobre produtividade/gestão

---

## 🔧 Estrutura do Projeto

```
neurolayout/
├── src/
│   ├── components/          # Componentes React
│   │   ├── ConfigPanel.tsx     # Painel de configuração
│   │   ├── ContentEditor.tsx   # Editor de conteúdo
│   │   └── PreviewPanel.tsx    # Preview do documento
│   ├── engine/              # "Cérebro" do sistema
│   │   ├── themeEngine.ts      # Análise psicográfica
│   │   ├── contentAnalyzer.ts  # Parser de conteúdo
│   │   └── layoutGenerator.ts  # Geração de HTML
│   ├── App.tsx              # Componente principal
│   ├── types.ts             # TypeScript interfaces
│   └── index.css            # Estilos globais
├── SYSTEM_PROMPT.md         # Prompt para IA (backend)
├── backend-example.js       # Exemplo de integração backend
└── README.md                # Documentação
```

---

## 🧠 Integração com Backend (Opcional)

### Pré-requisitos Backend

```bash
npm install express openai puppeteer cors
```

### Configuração

1. Copie `.env.example` para `.env`:
   ```bash
   cp .env.example .env
   ```

2. Adicione sua OpenAI API Key:
   ```
   OPENAI_API_KEY=sk-your-key-here
   ```

3. Execute o backend:
   ```bash
   node backend-example.js
   ```

### Endpoints Disponíveis

```
POST /api/generate           # Gera layout com IA
POST /api/generate-images    # Gera imagens com DALL-E
POST /api/export-pdf         # Exporta para PDF
POST /api/process-complete   # Workflow completo
```

### Exemplo de Requisição

```javascript
fetch('http://localhost:3001/api/generate', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    text: 'Seu conteúdo aqui...',
    audience: 'Mulheres 40+, bem-estar',
    density: 4,
    guidelines: 'Elegante, tons pastéis'
  })
})
```

---

## 📦 Build para Produção

```bash
npm run build
```

Os arquivos otimizados estarão em `dist/`

### Deploy

Compatível com:
- **Vercel** (recomendado)
- **Netlify**
- **AWS S3 + CloudFront**
- Qualquer hosting de SPA

---

## 🎯 Próximos Passos

### Melhorias Imediatas

1. **Backend Real:**
   - Integrar OpenAI API
   - Adicionar banco de dados (PostgreSQL/MongoDB)
   - Sistema de autenticação (Clerk/Auth0)

2. **Geração de Imagens:**
   - DALL-E 3 para gerar imagens dos placeholders
   - Midjourney API via Discord bot

3. **Export PDF:**
   - Puppeteer/Playwright para renderização
   - PrinceXML para qualidade profissional
   - WeasyPrint (alternativa open-source)

4. **Monetização:**
   - Stripe para pagamentos
   - Sistema de créditos/planos
   - Watermark em versão gratuita

### Funcionalidades Avançadas

- [ ] Editor WYSIWYG inline
- [ ] Templates pré-prontos
- [ ] IA para sugerir melhorias no texto
- [ ] Colaboração em tempo real (WebSockets)
- [ ] Biblioteca de assets (imagens, ícones)
- [ ] Export multi-formato (EPUB, Markdown, HTML)
- [ ] Análise de SEO do conteúdo

---

## 🐛 Troubleshooting

### Erro: "Module not found"
```bash
rm -rf node_modules package-lock.json
npm install
```

### Porta 3000 já em uso
```bash
# Mude em vite.config.ts
server: { port: 3001 }
```

### Fontes não carregam
Verifique conexão com internet (fontes vêm do Google Fonts)

### Tailwind CSS não funciona
```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

---

## 📚 Recursos de Aprendizado

### Documentação Oficial
- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Vite](https://vitejs.dev)

### Design Editorial
- "Thinking with Type" - Ellen Lupton
- "The Elements of Typographic Style" - Robert Bringhurst
- [Butterick's Practical Typography](https://practicaltypography.com)

### IA & Prompting
- [OpenAI Prompt Engineering Guide](https://platform.openai.com/docs/guides/prompt-engineering)
- [Anthropic Claude Prompting](https://docs.anthropic.com/claude/docs)

---

## 🤝 Suporte

**Dúvidas?** 
- Consulte o `README.md`
- Leia o `SYSTEM_PROMPT.md` para entender a lógica
- Veja exemplos em `backend-example.js`

---

## 📄 Licença

Este é um projeto educacional/MVP open-source.

**Desenvolvido com 🧠 + ⚡ por um Arquiteto de Software**
