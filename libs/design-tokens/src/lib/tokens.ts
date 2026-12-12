import tokens from './tokens.json' with { type: 'json' };

export type TokenType =
  | 'color'
  | 'spacing'
  | 'borderRadius'
  | 'fontFamilies'
  | 'fontSizes'
  | 'lineHeights'
  | 'fontWeights'
  | 'strokeWidth'
  | 'boxShadow'
  | 'borderWidth';

export interface ScalarToken {
  value: string | number;
  type: TokenType;
}

export interface ShadowValue {
  x: string;
  y: string;
  blur: string;
  spread: string;
  color: string;
  type: string;
}

export interface ShadowToken {
  value: ShadowValue | 'none';
  type: 'boxShadow';
}

export type DesignToken = ScalarToken | ShadowToken;

export const rawTokens = tokens;
export const brand = tokens.brand;
export const primitives = tokens.primitives;
export const semantic = tokens.semantic;
export const components = tokens.components;

// Resolves token references like {primitives.color-white} to their raw value
export function resolveToken(ref: string): string {
  const match = ref.match(/^\{(.+?)\}$/);
  if (!match) return ref;
  const [group, key] = match[1].split('.');
  const groupTokens = (tokens as unknown as Record<string, Record<string, DesignToken>>)[group];
  if (!groupTokens) return ref;
  const token = groupTokens[key];
  if (!token) return ref;
  const value = typeof token.value === 'string' ? token.value : String(token.value);
  return value.startsWith('{') ? resolveToken(value) : value;
}
