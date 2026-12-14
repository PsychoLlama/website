import { style } from '@vanilla-extract/css';
import { theme } from '../theme.css';

export const container: string = style({
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  color: theme.color.text,
  fontSize: '16px',
});

export const navigation: string = style({
  padding: '0.5rem',
  color: theme.color.green,
  display: 'flex',
  position: 'sticky',
  bottom: 0,
  backgroundColor: theme.color.background,
});

export const navItem: string = style({
  margin: '0 1ch',

  '::before': {
    content: 'counter(nav-link) ":"',
    counterIncrement: 'nav-link',
  },

  selectors: {
    '&[data-active="true"]': {
      marginRight: 0,
    },

    '&[data-active="true"]::after': {
      content: '"*"',
    },
  },
});

export const revision: string = style({
  margin: 0,

  '::before': {
    content: '[',
  },

  '::after': {
    content: ']',
  },

  '@media': {
    'screen and (max-width: 640px)': {
      display: 'none',
    },
  },
});

export const navLink: string = style({
  cursor: 'pointer',
  borderBottom: '1px solid transparent',
  color: 'inherit',
  textDecoration: 'none',

  selectors: {
    '&:hover, &:focus': {
      color: theme.color.text,
    },
  },
});

export const links: string = style({
  padding: 0,
  margin: 0,
  listStyleType: 'none',
  display: 'flex',
  counterSet: 'nav-link -1',
});

export const githubLink: string = style({
  cursor: 'pointer',
  borderBottom: '1px solid transparent',
  color: 'inherit',
  textDecoration: 'none',

  selectors: {
    '&:hover, &:focus': {
      color: theme.color.text,
      borderBottomColor: theme.color.text,
    },
  },
});
