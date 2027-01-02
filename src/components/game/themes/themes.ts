export type Theme = 'classic' | 'vanilla' | 'tech' | 'magic';

export const INK: Record<Theme, string> = {
  classic: 'text-[#4f391f]',
  vanilla: 'text-white',
  tech: 'text-white',
  magic: 'text-[#2c0d26]',
};

export const PAPER: Record<Theme, string> = {
  classic: '#e8d3b6',
  vanilla: '#28282c',
  tech: '#00008d',
  magic: '#dac399',
};

export function hasShadow(theme: Theme): boolean {
  return theme === 'vanilla' || theme === 'tech';
}

export function isBook(theme: Theme): boolean {
  return theme === 'classic' || theme === 'magic';
}
