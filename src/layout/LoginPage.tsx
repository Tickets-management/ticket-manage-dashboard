import { useState, type FormEvent } from 'react';
import { Box, Button, CircularProgress, IconButton, InputAdornment, TextField, Typography } from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import { useLogin, useNotify } from 'react-admin';
import { horizon } from '../theme/horizonTheme';

/**
 * Page de connexion en deux colonnes, façon Horizon UI : formulaire à gauche,
 * panneau en dégradé violet aux couleurs de Tickets Manage à droite (masqué sur mobile).
 */
export const LoginPage = () => {
  const login = useLogin();
  const notify = useNotify();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    try {
      await login({ username: email, password });
    } catch (error) {
      notify((error as Error)?.message || 'Connexion impossible', { type: 'error' });
      setLoading(false);
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', bgcolor: 'background.paper' }}>
      <Box
        sx={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          px: { xs: 3, sm: 8, lg: 12 },
          py: 6,
        }}
      >
        <Box sx={{ width: '100%', maxWidth: 420, mx: { xs: 'auto', lg: 0 } }}>
          <Typography variant="h4" component="h1" sx={{ fontSize: { xs: 30, sm: 36 }, mb: 1 }}>
            Connexion
          </Typography>
          <Typography sx={{ color: 'text.secondary', mb: 4 }}>
            Entrez votre email et votre mot de passe pour accéder à l'administration.
          </Typography>

          <Box component="form" onSubmit={handleSubmit} noValidate sx={{ display: 'grid', gap: 2.5 }}>
            <TextField
              label="Email"
              type="text"
              autoComplete="username"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              fullWidth
              autoFocus
              slotProps={{ input: { sx: { borderRadius: 4 } } }}
            />
            <TextField
              label="Mot de passe"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              fullWidth
              slotProps={{
                input: {
                  sx: { borderRadius: 4 },
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
                        onClick={() => setShowPassword((visible) => !visible)}
                        edge="end"
                      >
                        {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                      </IconButton>
                    </InputAdornment>
                  ),
                },
              }}
            />
            <Button
              type="submit"
              variant="contained"
              size="large"
              disabled={loading || !email || !password}
              sx={{ mt: 1, py: 1.5, borderRadius: 4, boxShadow: 'none' }}
            >
              {loading ? <CircularProgress size={24} color="inherit" /> : 'Se connecter'}
            </Button>
          </Box>

          <Typography variant="body2" sx={{ color: 'text.secondary', mt: 3 }}>
            Accès réservé aux administrateurs de la billetterie.
          </Typography>
        </Box>
      </Box>

      <Box
        aria-hidden
        sx={{
          display: { xs: 'none', md: 'flex' },
          flex: 1,
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 2,
          color: '#ffffff',
          textAlign: 'center',
          px: 6,
          background: `linear-gradient(135deg, #868CFF 0%, ${horizon.brand} 100%)`,
          borderBottomLeftRadius: 200,
        }}
      >
        <Typography sx={{ fontSize: 44, fontWeight: 800, letterSpacing: '-1px', lineHeight: 1.1 }}>
          TICKETS{' '}
          <Box component="span" sx={{ fontWeight: 400 }}>
            MANAGE
          </Box>
        </Typography>
        <Typography sx={{ opacity: 0.85, maxWidth: 360 }}>
          Événements, billets, réservations et utilisateurs, au même endroit.
        </Typography>
      </Box>
    </Box>
  );
};
