import { Alert, Box, Card, CardContent, CardHeader, List, ListItemButton, ListItemText, Skeleton, Typography } from '@mui/material';
import EventIcon from '@mui/icons-material/Event';
import ConfirmationNumberIcon from '@mui/icons-material/ConfirmationNumber';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import PeopleIcon from '@mui/icons-material/People';
import PaymentsIcon from '@mui/icons-material/Payments';
import { Link, Title, useCreatePath } from 'react-admin';
import { StatCard } from './StatCard';
import { RankedBarChart } from './RankedBarChart';
import { useDashboardStats } from './useDashboardStats';
import { RESERVATION_STATUS_CHOICES } from '../reservations/reservationStatus';

const number = (value: number) => value.toLocaleString('fr-FR').replace(/\u202f/g, '\u00a0');
const ariary = (value: number) => `${number(value)} Ar`;
const longDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' });

const ChartCard = ({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) => (
  <Card sx={{ height: '100%' }}>
    <CardHeader title={title} subheader={subtitle} titleTypographyProps={{ variant: 'h6' }} />
    <CardContent sx={{ pt: 0 }}>{children}</CardContent>
  </Card>
);

/** Page d'accueil : chiffres clés, places restantes, réservations et prochains événements */
export const Dashboard = () => {
  const { stats, error, loading } = useDashboardStats();
  const createPath = useCreatePath();

  return (
    <Box sx={{ py: 2, display: 'grid', gap: 2 }}>
      <Title title="Tableau de bord" />

      {error && <Alert severity="error">Impossible de charger les indicateurs : {error.message}</Alert>}

      <Box
        sx={{
          display: 'grid',
          gap: 2,
          gridTemplateColumns: { xs: 'repeat(2, 1fr)', lg: 'repeat(5, 1fr)' },
        }}
      >
        <StatCard
          icon={<EventIcon />}
          label="Événements"
          loading={loading}
          value={stats ? number(stats.events) : undefined}
          detail={stats ? `${number(stats.publishedEvents)} publiés` : undefined}
        />
        <StatCard
          icon={<ConfirmationNumberIcon />}
          label="Places en vente"
          loading={loading}
          value={stats ? number(stats.remainingSeats) : undefined}
          detail={stats ? `${number(stats.tickets)} billets différents` : undefined}
        />
        <StatCard
          icon={<ReceiptLongIcon />}
          label="Réservations"
          loading={loading}
          value={stats ? number(stats.reservations) : undefined}
          detail={stats ? `${number(stats.pendingReservations)} en attente` : undefined}
        />
        <StatCard
          icon={<PaymentsIcon />}
          label="Montant réservé"
          loading={loading}
          value={stats ? ariary(stats.bookedAmount) : undefined}
          detail="réservations actives"
        />
        <StatCard icon={<PeopleIcon />} label="Utilisateurs" loading={loading} value={stats ? number(stats.users) : undefined} />
      </Box>

      <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', lg: '3fr 2fr' } }}>
        <ChartCard title="Places restantes" subtitle="Par événement, tous types de billets confondus">
          {loading ? (
            <Skeleton variant="rounded" height={220} />
          ) : (
            <RankedBarChart
              data={stats?.remainingByEvent ?? []}
              unit="places"
              emptyText="Aucune place en vente pour le moment"
            />
          )}
        </ChartCard>

        <ChartCard title="Réservations par statut" subtitle="Toutes les réservations enregistrées">
          {loading ? (
            <Skeleton variant="rounded" height={180} />
          ) : (
            <RankedBarChart
              data={(stats?.reservationsByStatus ?? []).map(({ status, value }) => ({
                name: RESERVATION_STATUS_CHOICES.find((choice) => choice.id === status)?.name ?? status,
                value,
              }))}
              unit="réservations"
              emptyText="Aucune réservation pour le moment"
            />
          )}
        </ChartCard>
      </Box>

      <Card>
        <CardHeader title="Prochains événements publiés" titleTypographyProps={{ variant: 'h6' }} />
        <CardContent sx={{ pt: 0 }}>
          {loading ? (
            <Skeleton variant="rounded" height={160} />
          ) : stats?.upcomingEvents.length ? (
            <List disablePadding>
              {stats.upcomingEvents.map((event) => (
                <ListItemButton
                  key={event.eventId}
                  component={Link}
                  to={createPath({ resource: 'events', id: event.eventId, type: 'show' })}
                  sx={{ borderRadius: 2 }}
                >
                  <ListItemText
                    primary={event.title}
                    secondary={`${longDate(event.date)} à ${event.time.slice(0, 5)} — ${event.location}`}
                  />
                </ListItemButton>
              ))}
            </List>
          ) : (
            <Typography color="text.secondary">Aucun événement publié à venir</Typography>
          )}
        </CardContent>
      </Card>
    </Box>
  );
};
