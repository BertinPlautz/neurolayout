export interface ProjectConfig {
  targetAudience: string;
  designGuidelines: string;
  visualDensity: number;
  content: string;
}

export interface DesignSystem {
  primary_color: string;
  secondary_color: string;
  accent_color: string;
  font_heading: string;
  font_body: string;
  psychology_reasoning: string;
  vibe: string;
}

export interface GeneratedDocument {
  design_system: DesignSystem;
  html_content: string;
  metadata: {
    word_count: number;
    estimated_pages: number;
    reading_time: number;
  };
}

export type AudiencePreset = {
  name: string;
  description: string;
  icon: string;
  design: DesignSystem;
};
