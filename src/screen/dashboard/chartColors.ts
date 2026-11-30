import type { Theme } from '@mui/material/styles';
import { horizon } from '../../theme/horizonTheme';

/**
 * Couleur des barres (une seule série par graphique) : violet Horizon, validé en contraste
 * sur la carte claire (#ffffff) et sombre (#111C44).
 */
export const barColor = (theme: Theme) => (theme.palette.mode === 'dark' ? horizon.brandDark : horizon.brand);
