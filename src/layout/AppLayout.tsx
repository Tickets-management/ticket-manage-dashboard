import type { ReactNode } from 'react';
import { Box, Divider, Typography } from '@mui/material';
import { AppBar, Layout, Menu, TitlePortal, useSidebarState } from 'react-admin';
import { horizon } from '../theme/horizonTheme';

/** Logo texte en haut du menu, façon « HORIZON FREE » */
const Brand = () => {
  const [open] = useSidebarState();
  return (
    <Box sx={{ px: open ? 3 : 1.5, pt: 3, pb: 2 }}>
      <Typography
        component="p"
        sx={{ fontSize: open ? 24 : 16, fontWeight: 800, letterSpacing: '-0.5px', textAlign: open ? 'left' : 'center' }}
      >
        {open ? (
          <>
            TICKETS{' '}
            <Box component="span" sx={{ fontWeight: 400 }}>
              MANAGE
            </Box>
          </>
        ) : (
          'TM'
        )}
      </Typography>
      <Divider sx={{ mt: 2.5 }} />
    </Box>
  );
};

const AppMenu = () => (
  <Menu>
    <Brand />
    <Menu.DashboardItem primaryText="Tableau de bord" />
    <Menu.ResourceItems />
  </Menu>
);

/** Barre du haut : petite ligne « Administration » au-dessus du titre de la page, en grand */
const AppHeader = () => (
  <AppBar>
    <Box sx={{ flex: 1, py: 0.5, minWidth: 0 }}>
      <Typography variant="caption" sx={{ color: horizon.muted, display: { xs: 'none', sm: 'block' } }}>
        Administration
      </Typography>
      <TitlePortal variant="h5" sx={{ fontWeight: 700, letterSpacing: '-0.5px', lineHeight: 1.2 }} />
    </Box>
  </AppBar>
);

export const AppLayout = ({ children }: { children: ReactNode }) => (
  <Layout appBar={AppHeader} menu={AppMenu}>
    {children}
  </Layout>
);
