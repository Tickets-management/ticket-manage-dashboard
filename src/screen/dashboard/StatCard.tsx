import { Box, Card, CardContent, Skeleton, Typography } from '@mui/material';
import type { ReactNode } from 'react';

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
    <CardContent sx={{ display: 'flex', gap: { xs: 1.5, sm: 2 }, alignItems: 'flex-start', p: { xs: 1.5, sm: 2 } }}>
      <Box
        aria-hidden
        sx={{
          display: 'grid',
          placeItems: 'center',
          width: { xs: 36, sm: 44 },
          height: { xs: 36, sm: 44 },
          flexShrink: 0,
          borderRadius: 2,
          color: 'primary.main',
          bgcolor: (theme) => (theme.palette.mode === 'dark' ? 'rgba(144, 85, 253, 0.16)' : 'rgba(144, 85, 253, 0.1)'),
        }}
      >
        {icon}
      </Box>
      <Box sx={{ minWidth: 0 }}>
        <Typography variant="body2" color="text.secondary">
          {label}
        </Typography>
        <Typography variant="h5" component="p" sx={{ fontWeight: 600, lineHeight: 1.3 }}>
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
