import { ContentElement } from './contentAnalyzer';
import { DesignSystem } from '../types';

/**
 * LAYOUT GENERATOR
 * Transforma elementos de conteúdo em HTML estilizado com Tailwind CSS
 */

export const generateHTML = (
  elements: ContentElement[],
  designSystem: DesignSystem,
  visualDensity: number
): string => {
  let html = '';
  let elementCount = 0;
  let lastImageIndex = -10;
  
  const fontHeadingClass = designSystem.font_heading === 'Playfair Display' ? 'font-serif' : 'font-display';
  const fontBodyClass = 'font-sans';
  
  elements.forEach((element, index) => {
    elementCount++;
    
    // Lógica de inserção de imagens baseada na densidade visual
    const shouldInsertImage = shouldAddImagePlaceholder(visualDensity, elementCount, index - lastImageIndex);
    
    if (shouldInsertImage && element.type === 'paragraph') {
      html += generateImagePlaceholder(element.content, designSystem);
      lastImageIndex = index;
    }
    
    switch (element.type) {
      case 'h1':
        html += `
          <div class="page-break ${index > 0 ? 'mt-12' : ''}">
            <h1 class="${fontHeadingClass} text-5xl font-bold mb-8 text-balance no-orphans leading-tight" 
                style="color: ${designSystem.primary_color};">
              ${highlightKeywords(element.content)}
            </h1>
          </div>
        `;
        break;
        
      case 'h2':
        html += `
          <h2 class="${fontHeadingClass} text-3xl font-semibold mt-10 mb-6 text-balance avoid-break" 
              style="color: ${designSystem.primary_color};">
            ${element.content}
          </h2>
        `;
        break;
        
      case 'h3':
        html += `
          <h3 class="${fontHeadingClass} text-2xl font-medium mt-8 mb-4 text-balance avoid-break" 
              style="color: ${designSystem.secondary_color};">
            ${element.content}
          </h3>
        `;
        break;
        
      case 'paragraph':
        const tone = element.metadata?.emotionalTone || 'neutral';
        const isKey = element.metadata?.isKeyPoint;
        
        if (isKey) {
          // Frase-chave vira Pull Quote
          html += `
            <blockquote class="avoid-break my-8 pl-6 border-l-4 italic text-xl leading-relaxed" 
                        style="border-color: ${designSystem.accent_color}; color: ${designSystem.secondary_color};">
              ${enhanceText(element.content)}
            </blockquote>
          `;
        } else {
          const bgClass = getToneBackgroundClass(tone, designSystem);
          html += `
            <p class="${fontBodyClass} text-lg leading-relaxed mb-6 no-orphans ${bgClass}" 
               style="color: ${designSystem.secondary_color};">
              ${enhanceText(element.content)}
            </p>
          `;
        }
        break;
        
      case 'list':
        const items = element.content.split('|||');
        html += `
          <ul class="avoid-break my-6 space-y-3">
            ${items.map(item => `
              <li class="${fontBodyClass} text-lg flex items-start" style="color: ${designSystem.secondary_color};">
                <span class="mr-3 mt-1 flex-shrink-0 w-2 h-2 rounded-full" 
                      style="background-color: ${designSystem.accent_color};"></span>
                <span>${enhanceText(item)}</span>
              </li>
            `).join('')}
          </ul>
        `;
        break;
        
      case 'quote':
        html += `
          <div class="avoid-break my-8 p-6 rounded-lg bg-gradient-to-br from-slate-50 to-slate-100 border-l-4" 
               style="border-color: ${designSystem.primary_color};">
            <p class="${fontHeadingClass} text-xl italic leading-relaxed" 
               style="color: ${designSystem.primary_color};">
              "${element.content}"
            </p>
          </div>
        `;
        break;
        
      case 'callout':
        html += generateCalloutBox(element.content, designSystem);
        break;
    }
  });
  
  return wrapInDocument(html, designSystem);
};

const shouldAddImagePlaceholder = (density: number, elementCount: number, gapSinceLastImage: number): boolean => {
  const thresholds = {
    1: 20, // Quase nunca
    2: 10,
    3: 6,
    4: 4,
    5: 2,  // Quase sempre
  };
  
  const threshold = thresholds[density as keyof typeof thresholds] || 6;
  return gapSinceLastImage >= threshold;
};

const generateImagePlaceholder = (context: string, design: DesignSystem): string => {
  const prompt = generateImagePrompt(context);
  
  return `
    <div class="avoid-break my-8 w-full aspect-video bg-gradient-to-br from-slate-100 to-slate-200 rounded-lg overflow-hidden relative group">
      <div class="absolute inset-0 flex items-center justify-center p-6">
        <div class="text-center">
          <svg class="w-16 h-16 mx-auto mb-4 opacity-40" style="color: ${design.accent_color};" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
          </svg>
          <p class="text-sm text-slate-500 font-medium mb-2">[IMG: AI Generated Image]</p>
          <p class="text-xs text-slate-400 leading-relaxed">${prompt}</p>
        </div>
      </div>
    </div>
  `;
};

const generateImagePrompt = (context: string): string => {
  const keywords = context.split(' ').slice(0, 15).join(' ');
  return `Professional photography or illustration representing: ${keywords}... High quality, appropriate lighting, relevant to context.`;
};

const generateCalloutBox = (content: string, design: DesignSystem): string => {
  let icon = '💡';
  let bgColor = '#fef3c7';
  let borderColor = design.accent_color;
  let title = 'Dica';
  
  if (content.includes('⚠️')) {
    icon = '⚠️';
    bgColor = '#fee2e2';
    title = 'Atenção';
  } else if (content.includes('✅')) {
    icon = '✅';
    bgColor = '#d1fae5';
    title = 'Sucesso';
  } else if (content.includes('📌')) {
    icon = '📌';
    bgColor = '#e0e7ff';
    title = 'Importante';
  }
  
  const cleanContent = content.replace(/^[⚠️💡✅📌🎯❗]\s*/, '');
  
  return `
    <div class="avoid-break my-6 p-6 rounded-lg border-2" 
         style="background-color: ${bgColor}; border-color: ${borderColor};">
      <div class="flex items-start gap-4">
        <span class="text-3xl flex-shrink-0">${icon}</span>
        <div class="flex-1">
          <h4 class="font-bold text-lg mb-2" style="color: ${design.primary_color};">${title}</h4>
          <p class="text-base leading-relaxed" style="color: ${design.secondary_color};">
            ${enhanceText(cleanContent)}
          </p>
        </div>
      </div>
    </div>
  `;
};

const enhanceText = (text: string): string => {
  // Detecta e destaca palavras-chave em negrito
  const keywords = ['importante', 'essencial', 'fundamental', 'crucial', 'atenção', 'lembre-se', 'nunca', 'sempre'];
  
  let enhanced = text;
  keywords.forEach(keyword => {
    const regex = new RegExp(`\\b(${keyword})\\b`, 'gi');
    enhanced = enhanced.replace(regex, '<strong>$1</strong>');
  });
  
  return enhanced;
};

const highlightKeywords = (text: string): string => {
  // Destaca última palavra do título com cor de acento
  const words = text.split(' ');
  if (words.length > 1) {
    const lastWord = words.pop();
    return `${words.join(' ')} <span class="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">${lastWord}</span>`;
  }
  return text;
};

const getToneBackgroundClass = (tone: string, design: DesignSystem): string => {
  switch (tone) {
    case 'urgent':
      return 'bg-red-50 p-4 rounded-lg border-l-4 border-red-500';
    case 'positive':
      return 'bg-green-50 p-4 rounded-lg border-l-4 border-green-500';
    case 'calm':
      return 'bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500';
    default:
      return '';
  }
};

const wrapInDocument = (content: string, design: DesignSystem): string => {
  return `
    <div class="document-container" style="
      background: white;
      padding: 3rem;
      min-height: 100vh;
      font-family: ${design.font_body}, sans-serif;
    ">
      ${content}
      
      <div class="mt-16 pt-8 border-t border-slate-200 text-center text-sm text-slate-400">
        <p>Gerado por NeuroLayout Engine v1.0</p>
        <p class="mt-2 italic">${design.psychology_reasoning}</p>
      </div>
    </div>
  `;
};
