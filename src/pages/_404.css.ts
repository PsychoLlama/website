import { style } from '@vanilla-extract/css';
import { theme } from '../theme.css';

export const container: string = style({
  padding: '1rem 2rem',
});

export const headers: string = style({
  margin: 0,
  lineHeight: '1.4rem',
});

export const redHighlight: string = style({
  color: theme.color.red,
});

export const body: string = style({
  whiteSpace: 'pre',
});
