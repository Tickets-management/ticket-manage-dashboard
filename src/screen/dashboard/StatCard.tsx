import { Box, Card, CardContent, Skeleton, Typography } from '@mui/material';
import type { ReactNode } from 'react';
import { horizon } from '../../theme/horizonTheme';

interface StatCardProps {
  icon: ReactNode;
  label: string;
  value?: string;
  detail?: string;
  loading?: boolean;
}

/** Tuile d'indicateur : un chiffre, son libellé, et un détail facultatif */
export const StatCard = ({ icon, label, value, detail, loading }: StatCardProps) => (
  <Card sx={{ height: '100%' }}>
    <CardContent
      sx={{
        display: 'flex',
        // sur mobile, icône au-dessus du texte pour laisser toute la largeur au chiffre
        flexDirection: { xs: 'column', sm: 'row' },
        gap: { xs: 1, sm: 2 },
        alignItems: { xs: 'flex-start', sm: 'center' },
        p: { xs: 1.5, sm: 2.5 },
        '&:last-child': { pb: { xs: 1.5, sm: 2.5 } },
      }}
    >
      <Box
        aria-hidden
        sx={{
          display: 'grid',
          placeItems: 'center',
          // pastille ronde Horizon : icône violette sur fond très clair (bleu nuit en mode sombre)
          width: { xs: 44, sm: 56 },
          height: { xs: 44, sm: 56 },
          flexShrink: 0,
          borderRadius: '50%',
          color: 'primary.main',
          bgcolor: (theme) => (theme.palette.mode === 'dark' ? horizon.iconBoxDark : horizon.pageLight),
          '& svg': { fontSize: { xs: 22, sm: 28 } },
        }}
      >
        {icon}
      </Box>
      <Box sx={{ minWidth: 0 }}>
        <Typography variant="body2" sx={{ color: horizon.muted, fontWeight: 500 }}>
          {label}
        </Typography>
        <Typography
          variant="h5"
          component="p"
          sx={{
            fontWeight: 700,
            lineHeight: 1.3,
            letterSpacing: '-0.5px',
            whiteSpace: 'nowrap',
            // les montants longs (ex. 1 005 000 Ar) restent sur une ligne
            fontSize: value && value.length > 9 ? { xs: '1.05rem', sm: '1.2rem' } : undefined,
          }}
        >
          {loading ? <Skeleton width={80} /> : value}
        </Typography>
        {detail && !loading && (
          <Typography variant="caption" color="text.secondary">
            {detail}
          </Typography>
        )}
      </Box>
    </CardContent>
  </Card>
);
