import type { Theme } from '@mui/material/styles';

/**
 * Couleur des barres (une seule série par graphique) : violet de la palette de référence,
 * validé en contraste sur la carte claire (#ffffff) et sombre (#151221) du thème Radiant.
 */
export const barColor = (theme: Theme) => (theme.palette.mode === 'dark' ? '#9887ef' : '#6a4ce2');
