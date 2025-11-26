import { DesignSystem } from '../types';

/**
 * NEUROLAYOUT ENGINE v1.0
 * Sistema inteligente de análise psicográfica e geração de design systems
 */

export const analyzeAudience = (targetAudience: string): DesignSystem => {
  const audienceLower = targetAudience.toLowerCase();
  
  // CORPORATIVO / EXECUTIVO
  if (audienceLower.match(/corporat|executiv|empresari|negócios|c-level|profissional/i)) {
    return {
      primary_color: '#1e3a8a',
      secondary_color: '#475569',
      accent_color: '#3b82f6',
      font_heading: 'Outfit',
      font_body: 'Inter',
      vibe: 'Autoridade e Profissionalismo',
      psychology_reasoning: 'Cores azuis transmitem confiança e estabilidade. Tipografia sans-serif moderna passa credibilidade e eficiência para o público corporativo.'
    };
  }
  
  // MULHERES EMPREENDEDORAS / BEM-ESTAR
  if (audienceLower.match(/mulher|empreendedor|bem-estar|wellness|saúde|40\+|premium/i)) {
    return {
      primary_color: '#d4af37',
      secondary_color: '#8b9d83',
      accent_color: '#f5f5dc',
      font_heading: 'Playfair Display',
      font_body: 'Lato',
      vibe: 'Elegância e Cuidado Premium',
      psychology_reasoning: 'Tons champagne e verde salvia evocam luxo acessível e bem-estar natural. Serifas elegantes combinadas com sans-serif leve criam hierarquia sofisticada ideal para mulheres 40+ classe A.'
    };
  }
  
  // JOVEM / GAMER / TECH
  if (audienceLower.match(/jovem|gamer|tech|tecnologia|digital|z|millennial|15-25/i)) {
    return {
      primary_color: '#8b5cf6',
      secondary_color: '#10b981',
      accent_color: '#fbbf24',
      font_heading: 'Outfit',
      font_body: 'Inter',
      vibe: 'Energia e Inovação',
      psychology_reasoning: 'Paleta neon vibrante com roxo dominante captura atenção da Gen Z. Fontes display modernas e altos contrastes facilitam leitura em telas e transmitem dinamismo tecnológico.'
    };
  }
  
  // ACADÊMICO / CIENTÍFICO
  if (audienceLower.match(/acadêmico|científico|estudante|universidade|pesquisa|professor/i)) {
    return {
      primary_color: '#0f172a',
      secondary_color: '#64748b',
      accent_color: '#0ea5e9',
      font_heading: 'Playfair Display',
      font_body: 'Inter',
      vibe: 'Seriedade e Clareza',
      psychology_reasoning: 'Esquema monocromático com toques de azul transmite autoridade acadêmica. Serifas clássicas para títulos + sans-serif para corpo otimizam legibilidade em textos densos.'
    };
  }
  
  // CRIANÇAS / EDUCAÇÃO INFANTIL
  if (audienceLower.match(/criança|infantil|kid|educação infantil|5-12/i)) {
    return {
      primary_color: '#ef4444',
      secondary_color: '#f59e0b',
      accent_color: '#3b82f6',
      font_heading: 'Outfit',
      font_body: 'Inter',
      vibe: 'Alegria e Descoberta',
      psychology_reasoning: 'Cores primárias vibrantes estimulam curiosidade infantil. Fontes arredondadas e amigáveis com alto contraste facilitam leitura para crianças em alfabetização.'
    };
  }
  
  // FINANÇAS / INVESTIMENTOS
  if (audienceLower.match(/finanç|invest|trader|econom|dinheiro|riqueza/i)) {
    return {
      primary_color: '#065f46',
      secondary_color: '#d97706',
      accent_color: '#fef3c7',
      font_heading: 'Outfit',
      font_body: 'Inter',
      vibe: 'Prosperidade e Estabilidade',
      psychology_reasoning: 'Verde escuro evoca crescimento financeiro e estabilidade. Acentos dourados transmitem riqueza. Tipografia clean e séria passa confiabilidade essencial no mercado financeiro.'
    };
  }
  
  // DEFAULT: MINIMALISTA MODERNO
  return {
    primary_color: '#18181b',
    secondary_color: '#71717a',
    accent_color: '#a855f7',
    font_heading: 'Outfit',
    font_body: 'Inter',
    vibe: 'Minimalismo Sofisticado',
    psychology_reasoning: 'Design neutro e moderno funciona universalmente. Contraste forte garante legibilidade, enquanto acento roxo adiciona personalidade sem comprometer profissionalismo.'
  };
};

export const applyDesignGuidelines = (
  baseDesign: DesignSystem,
  guidelines: string
): DesignSystem => {
  const guidelinesLower = guidelines.toLowerCase();
  
  let modified = { ...baseDesign };
  
  // Ajustes por palavras-chave nas diretrizes
  if (guidelinesLower.match(/minimalista|clean|simples/i)) {
    modified.accent_color = '#f3f4f6';
    modified.psychology_reasoning += ' Diretrizes minimalistas aplicadas: paleta reduzida para máximo foco no conteúdo.';
  }
  
  if (guidelinesLower.match(/colorido|vibrante|alegre/i)) {
    // Aumentar saturação mantendo harmonia
    modified.accent_color = '#fbbf24';
    modified.psychology_reasoning += ' Paleta enriquecida para transmitir energia positiva.';
  }
  
  if (guidelinesLower.match(/luxo|premium|sofisticado/i)) {
    modified.accent_color = '#d4af37';
    modified.psychology_reasoning += ' Elementos de luxo incorporados através de paleta dourada.';
  }
  
  if (guidelinesLower.match(/pastel|suave|delicado/i)) {
    modified.primary_color = '#93c5fd';
    modified.secondary_color = '#fca5a5';
    modified.accent_color = '#fde68a';
    modified.psychology_reasoning += ' Tons pastéis aplicados para criar atmosfera suave e acolhedora.';
  }
  
  // Ajustes de tipografia
  if (guidelinesLower.match(/serifada|clássico|tradicional/i)) {
    modified.font_heading = 'Playfair Display';
    modified.font_body = 'Lato';
  }
  
  if (guidelinesLower.match(/moderna|futurista|tech/i)) {
    modified.font_heading = 'Outfit';
    modified.font_body = 'Inter';
  }
  
  return modified;
};

export const getImageDensityConfig = (density: number) => {
  const configs = {
    1: {
      imagesPerPage: 0.5,
      description: 'Foco Acadêmico',
      strategy: 'Apenas capas de capítulos e elementos críticos',
      visualElements: ['chapter-cover'],
    },
    2: {
      imagesPerPage: 1,
      description: 'Texto Ilustrado',
      strategy: 'Imagem a cada 2-3 páginas para contexto',
      visualElements: ['chapter-cover', 'key-concepts'],
    },
    3: {
      imagesPerPage: 2,
      description: 'Balanceado',
      strategy: 'Elemento visual a cada 3 subtópicos',
      visualElements: ['chapter-cover', 'key-concepts', 'quotes', 'callouts'],
    },
    4: {
      imagesPerPage: 3,
      description: 'Visualmente Rico',
      strategy: 'Múltiplos elementos visuais por página',
      visualElements: ['chapter-cover', 'key-concepts', 'quotes', 'callouts', 'decorative'],
    },
    5: {
      imagesPerPage: 4,
      description: 'Estilo Revista',
      strategy: 'Imagem em quase cada seção, fundo visual, ícones em listas',
      visualElements: ['chapter-cover', 'key-concepts', 'quotes', 'callouts', 'decorative', 'backgrounds', 'icons'],
    },
  };
  
  return configs[density as keyof typeof configs] || configs[3];
};
