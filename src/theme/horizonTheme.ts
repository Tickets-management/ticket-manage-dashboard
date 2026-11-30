import { defaultDarkTheme, defaultLightTheme, type RaThemeOptions } from 'react-admin';

/**
 * Thème inspiré du design Horizon UI (https://github.com/horizon-ui/horizon-ui-chakra, licence MIT) :
 * police DM Sans, violet #422AFB, fond #F4F7FE / bleu nuit, cartes arrondies sans bordure,
 * menu avec barre verticale sur l'élément actif.
 */
export const horizon = {
  brand: '#422AFB',
  brandDark: '#7551FF',
  brandSoft: '#E9E3FF',
  pageLight: '#F4F7FE',
  pageDark: '#0B1437',
  cardDark: '#111C44',
  iconBoxDark: '#1B254B',
  heading: '#1B2559',
  muted: '#A3AED0',
  mutedStrong: '#707EAE',
  green: '#01B574',
  red: '#EE5D50',
  orange: '#FFB547',
};

const cardShadow = '14px 17px 40px 4px rgba(112, 144, 176, 0.08)';
const brandFocus = (dark: boolean) => (dark ? 'rgba(117, 81, 255, 0.5)' : 'rgba(66, 42, 251, 0.35)');

const shared = (mode: 'light' | 'dark'): RaThemeOptions => {
  const dark = mode === 'dark';
  const brand = dark ? horizon.brandDark : horizon.brand;
  const text = dark ? '#ffffff' : horizon.heading;

  return {
    palette: {
      mode,
      primary: { main: brand, contrastText: '#ffffff' },
      secondary: { main: dark ? horizon.brandDark : horizon.brand },
      success: { main: horizon.green },
      error: { main: horizon.red },
      warning: { main: horizon.orange },
      background: {
        default: dark ? horizon.pageDark : horizon.pageLight,
        paper: dark ? horizon.cardDark : '#ffffff',
      },
      text: { primary: text, secondary: dark ? horizon.muted : horizon.mutedStrong },
      divider: dark ? 'rgba(255, 255, 255, 0.08)' : '#E9EDF7',
    },
    shape: { borderRadius: 14 },
    typography: {
      fontFamily: '"DM Sans", system-ui, sans-serif',
      h4: { fontWeight: 700, letterSpacing: '-0.5px' },
      h5: { fontWeight: 700, letterSpacing: '-0.5px' },
      h6: { fontWeight: 700, letterSpacing: '-0.3px' },
      button: { textTransform: 'none', fontWeight: 600 },
    },
    sidebar: { width: 260, closedWidth: 70 },
    components: {
      MuiCssBaseline: {
        styleOverrides: { body: { letterSpacing: '-0.2px' } },
      },
      MuiPaper: {
        styleOverrides: {
          root: { backgroundImage: 'none' },
          rounded: { borderRadius: 20 },
          elevation1: { boxShadow: dark ? 'none' : cardShadow },
        },
      },
      MuiCard: {
        defaultProps: { elevation: 1 },
        styleOverrides: { root: { borderRadius: 20, border: 'none' } },
      },
      MuiButton: {
        styleOverrides: { root: { borderRadius: 16, paddingInline: 16 } },
      },
      MuiChip: {
        styleOverrides: { root: { fontWeight: 600 } },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            // barre du haut transparente et floutée, comme Horizon
            backgroundColor: dark ? 'rgba(11, 20, 55, 0.5)' : 'rgba(244, 247, 254, 0.6)',
            backdropFilter: 'blur(20px)',
            color: text,
            boxShadow: 'none',
          },
        },
      },
      MuiTableCell: {
        styleOverrides: {
          head: {
            color: dark ? horizon.muted : horizon.muted,
            fontSize: 12,
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.4px',
          },
          root: { borderColor: dark ? 'rgba(255, 255, 255, 0.06)' : '#E9EDF7' },
        },
      },
      MuiFilledInput: {
        styleOverrides: {
          root: {
            borderRadius: 16,
            backgroundColor: dark ? horizon.iconBoxDark : horizon.pageLight,
            '&:before, &:after': { display: 'none' },
            // même teinte au survol et au focus (MUI assombrit le fond par défaut)
            '&:hover, &.Mui-focused': { backgroundColor: dark ? horizon.iconBoxDark : horizon.pageLight },
            '&.Mui-focused': { boxShadow: `0 0 0 2px ${brandFocus(dark)}` },
          },
        },
      },
      RaSidebar: {
        styleOverrides: {
          root: {
            '& .RaSidebar-fixed': { backgroundColor: dark ? horizon.cardDark : '#ffffff' },
            '& .MuiDrawer-paper': { borderRight: 'none' },
          },
        },
      },
      RaMenuItemLink: {
        styleOverrides: {
          root: {
            position: 'relative',
            margin: '2px 0',
            paddingBlock: 10,
            color: dark ? horizon.muted : horizon.muted,
            fontWeight: 500,
            '& .RaMenuItemLink-icon': { color: dark ? horizon.muted : horizon.muted, minWidth: 40 },
            // élément actif : texte en gras, icône violette, barre verticale à droite
            '&.RaMenuItemLink-active': {
              color: text,
              fontWeight: 700,
              backgroundColor: 'transparent',
              '& .RaMenuItemLink-icon': { color: brand },
              '&::after': {
                content: '""',
                position: 'absolute',
                right: 0,
                top: '50%',
                transform: 'translateY(-50%)',
                width: 4,
                height: 36,
                borderRadius: 5,
                backgroundColor: brand,
              },
            },
          },
        },
      },
      RaFilterForm: {
        styleOverrides: {
          root: {
            // les filtres sont posés sur le fond de page : on leur donne le fond des cartes
            alignItems: 'flex-end',
            columnGap: 12,
            '& .MuiFilledInput-root, & .MuiFilledInput-root:hover, & .MuiFilledInput-root.Mui-focused': {
              backgroundColor: dark ? horizon.cardDark : '#ffffff',
            },
            '& .MuiFilledInput-root': { boxShadow: dark ? 'none' : cardShadow },
          },
        },
      },
      RaLayout: {
        styleOverrides: {
          root: {
            '& .RaLayout-content': { paddingInline: 24, paddingTop: 8 },
          },
        },
      },
    },
  };
};

type Plain = Record<string, unknown>;
const isPlain = (value: unknown): value is Plain =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

/** Fusion récursive : nos réglages complètent le thème par défaut de React Admin sans l'écraser */
const merge = (base: Plain, extra: Plain): Plain =>
  Object.fromEntries(
    [...new Set([...Object.keys(base), ...Object.keys(extra)])].map((key) => [
      key,
      isPlain(base[key]) && isPlain(extra[key]) ? merge(base[key], extra[key]) : (extra[key] ?? base[key]),
    ]),
  );

export const horizonLightTheme = merge(defaultLightTheme as Plain, shared('light') as Plain) as RaThemeOptions;
export const horizonDarkTheme = merge(defaultDarkTheme as Plain, shared('dark') as Plain) as RaThemeOptions;
