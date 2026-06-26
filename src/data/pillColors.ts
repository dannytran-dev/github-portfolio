export type PillType = 'language' | 'engine' | 'company' | 'tool' | 'platform';

export const pillColors: Record<PillType, { bg: string; fg: string }> = {
  language: { bg: '#1f3a5f', fg: '#7fb2ff' },
  engine: { bg: '#1f4d3a', fg: '#6fe3a8' },
  company: { bg: '#3a3a3a', fg: '#d4d4d4' },
  tool: { bg: '#4a2f5c', fg: '#cf9bff' },
  platform: { bg: '#5c3a1f', fg: '#ffb877' },
};
