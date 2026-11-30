import { Chip } from '@mui/material';
import { alpha, useTheme } from '@mui/material/styles';
import { horizon } from '../../theme/horizonTheme';

export type Tone = 'success' | 'warning' | 'error' | 'brand' | 'neutral';

const toneColor = (tone: Tone, dark: boolean) =>
  ({
    success: horizon.green,
    warning: dark ? horizon.orange : '#B7791F',
    error: horizon.red,
    brand: dark ? horizon.brandDark : horizon.brand,
    neutral: dark ? horizon.muted : horizon.mutedStrong,
  })[tone];

/** Pastille au fond teinté et au texte coloré (le libellé porte toujours l'information, pas seulement la couleur) */
export const SoftChip = ({ label, tone }: { label: string; tone: Tone }) => {
  const theme = useTheme();
  const color = toneColor(tone, theme.palette.mode === 'dark');
  return (
    <Chip
      size="small"
      label={label}
      sx={{
        color,
        bgcolor: alpha(color, theme.palette.mode === 'dark' ? 0.18 : 0.12),
        fontWeight: 700,
        borderRadius: 2,
      }}
    />
  );
};
