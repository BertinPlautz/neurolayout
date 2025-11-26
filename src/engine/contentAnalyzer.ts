/**
 * CONTENT ANALYZER
 * Analisa e estrutura o conteúdo bruto em elementos semânticos
 */

export interface ContentElement {
  type: 'h1' | 'h2' | 'h3' | 'paragraph' | 'list' | 'quote' | 'callout' | 'image-placeholder';
  content: string;
  metadata?: {
    emotionalTone?: 'neutral' | 'positive' | 'negative' | 'urgent' | 'calm';
    isKeyPoint?: boolean;
    shouldBreakPage?: boolean;
  };
}

export const analyzeContent = (text: string): ContentElement[] => {
  const lines = text.split('\n').filter(line => line.trim());
  const elements: ContentElement[] = [];
  
  let currentList: string[] = [];
  
  lines.forEach((line, index) => {
    const trimmed = line.trim();
    
    // H1 - Títulos principais (sempre quebra página)
    if (trimmed.match(/^#\s+(.+)/)) {
      if (currentList.length > 0) {
        elements.push({ type: 'list', content: currentList.join('|||') });
        currentList = [];
      }
      elements.push({
        type: 'h1',
        content: trimmed.replace(/^#\s+/, ''),
        metadata: { shouldBreakPage: index > 0 }
      });
      return;
    }
    
    // H2 - Subtítulos
    if (trimmed.match(/^##\s+(.+)/)) {
      if (currentList.length > 0) {
        elements.push({ type: 'list', content: currentList.join('|||') });
        currentList = [];
      }
      elements.push({
        type: 'h2',
        content: trimmed.replace(/^##\s+/, '')
      });
      return;
    }
    
    // H3 - Sub-subtítulos
    if (trimmed.match(/^###\s+(.+)/)) {
      if (currentList.length > 0) {
        elements.push({ type: 'list', content: currentList.join('|||') });
        currentList = [];
      }
      elements.push({
        type: 'h3',
        content: trimmed.replace(/^###\s+/, '')
      });
      return;
    }
    
    // Listas
    if (trimmed.match(/^[-*•]\s+(.+)/)) {
      currentList.push(trimmed.replace(/^[-*•]\s+/, ''));
      return;
    }
    
    // Citações (linhas que começam com >)
    if (trimmed.match(/^>\s+(.+)/)) {
      if (currentList.length > 0) {
        elements.push({ type: 'list', content: currentList.join('|||') });
        currentList = [];
      }
      elements.push({
        type: 'quote',
        content: trimmed.replace(/^>\s+/, '')
      });
      return;
    }
    
    // Callouts especiais (linhas com ⚠️, 💡, ✅, etc)
    if (trimmed.match(/^[⚠️💡✅📌🎯❗]/)) {
      if (currentList.length > 0) {
        elements.push({ type: 'list', content: currentList.join('|||') });
        currentList = [];
      }
      elements.push({
        type: 'callout',
        content: trimmed
      });
      return;
    }
    
    // Parágrafos normais
    if (trimmed.length > 0) {
      if (currentList.length > 0) {
        elements.push({ type: 'list', content: currentList.join('|||') });
        currentList = [];
      }
      
      // Análise de tom emocional
      const tone = detectEmotionalTone(trimmed);
      const isKeyPoint = isKeyPhrase(trimmed);
      
      elements.push({
        type: 'paragraph',
        content: trimmed,
        metadata: { emotionalTone: tone, isKeyPoint }
      });
    }
  });
  
  // Adicionar lista pendente
  if (currentList.length > 0) {
    elements.push({ type: 'list', content: currentList.join('|||') });
  }
  
  return elements;
};

const detectEmotionalTone = (text: string): 'neutral' | 'positive' | 'negative' | 'urgent' | 'calm' => {
  const textLower = text.toLowerCase();
  
  if (textLower.match(/urgente|agora|imediato|atenção|cuidado|perigo/i)) return 'urgent';
  if (textLower.match(/sucesso|vitória|conquista|alegria|feliz|ótimo|excelente|incrível/i)) return 'positive';
  if (textLower.match(/problema|erro|falha|difícil|triste|perda|negativo/i)) return 'negative';
  if (textLower.match(/calma|tranquilo|paz|suave|relaxa|respir/i)) return 'calm';
  
  return 'neutral';
};

const isKeyPhrase = (text: string): boolean => {
  // Frases curtas e impactantes são consideradas key points
  if (text.length < 100 && text.match(/[.!?]$/)) return true;
  
  // Frases com palavras-chave importantes
  if (text.match(/importante|essencial|fundamental|crucial|chave|principal|lembre-se/i)) return true;
  
  return false;
};

export const extractKeywords = (text: string): string[] => {
  // Remove stopwords e extrai palavras relevantes
  const stopwords = ['o', 'a', 'de', 'da', 'do', 'em', 'um', 'uma', 'os', 'as', 'dos', 'das', 'para', 'com', 'por'];
  const words = text.toLowerCase().match(/\b[a-záàâãéèêíïóôõöúçñ]{4,}\b/g) || [];
  
  const filtered = words.filter(word => !stopwords.includes(word));
  const frequency: { [key: string]: number } = {};
  
  filtered.forEach(word => {
    frequency[word] = (frequency[word] || 0) + 1;
  });
  
  return Object.entries(frequency)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([word]) => word);
};

export const calculateReadingTime = (text: string): number => {
  const words = text.split(/\s+/).length;
  const wordsPerMinute = 200;
  return Math.ceil(words / wordsPerMinute);
};

export const estimatePages = (text: string): number => {
  const words = text.split(/\s+/).length;
  const wordsPerPage = 300;
  return Math.ceil(words / wordsPerPage);
};
