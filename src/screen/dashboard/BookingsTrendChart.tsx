import { useMemo, useState } from 'react';
import { Box, ToggleButton, ToggleButtonGroup, Typography, useTheme } from '@mui/material';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { barColor } from './chartColors';
import { localDay, type DashboardStats } from './useDashboardStats';

type Period = 30 | 90;

const format = (value: number) => value.toLocaleString('fr-FR').replace(/\u202f/g, '\u00a0');
const shortDate = (day: string) =>
  new Date(`${day}T00:00:00`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
const longDate = (day: string) =>
  new Date(`${day}T00:00:00`).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
/** Axe vertical compact : 250 k, 1,2 M */
const compactAriary = (value: number) =>
  value >= 1_000_000 ? `${format(Math.round(value / 100_000) / 10)} M` : value >= 1_000 ? `${format(Math.round(value / 1_000))} k` : `${value}`;

interface Point {
  day: string;
  /** Montant réservé ce jour-là */
  amount: number;
  seats: number;
  /** Montant cumulé depuis le début de la période (la courbe) */
  cumulative: number;
}

/** Un point par jour de la période, y compris les jours sans réservation (à zéro) */
const dailySeries = (bookings: DashboardStats['bookings'], period: Period): Point[] => {
  const byDay = new Map<string, Point>();
  const today = new Date();
  for (let offset = period - 1; offset >= 0; offset--) {
    const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - offset);
    const day = localDay(date);
    byDay.set(day, { day, amount: 0, seats: 0, cumulative: 0 });
  }
  for (const booking of bookings) {
    const point = byDay.get(booking.day);
    if (point) {
      point.amount += booking.amount;
      point.seats += booking.seats;
    }
  }
  let running = 0;
  return [...byDay.values()].map((point) => {
    running += point.amount;
    return { ...point, cumulative: running };
  });
};

/**
 * Montant réservé cumulé sur la période (une seule série : pas de légende, le titre la nomme) :
 * la courbe ne fait que monter, lisible même avec peu de réservations. Total en grand,
 * ligne verticale et infobulle (montant du jour + cumul) au survol.
 */
export const BookingsTrendChart = ({ bookings }: { bookings: DashboardStats['bookings'] }) => {
  const theme = useTheme();
  const [period, setPeriod] = useState<Period>(30);
  const data = useMemo(() => dailySeries(bookings, period), [bookings, period]);
  const total = data.reduce((sum, point) => sum + point.amount, 0);
  const seats = data.reduce((sum, point) => sum + point.seats, 0);
  const color = barColor(theme);
  const gradientId = `bookings-gradient-${theme.palette.mode}`;

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 2, mb: 2, flexWrap: 'wrap' }}>
        <Box>
          <Typography sx={{ fontSize: { xs: 26, sm: 32 }, fontWeight: 700, letterSpacing: '-0.5px', lineHeight: 1.2 }}>
            {format(total)} Ar
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {format(seats)} places réservées sur les {period} derniers jours
          </Typography>
        </Box>
        <ToggleButtonGroup
          size="small"
          exclusive
          value={period}
          onChange={(_, value: Period | null) => value && setPeriod(value)}
          aria-label="Période"
        >
          <ToggleButton value={30} sx={{ px: 1.5, borderRadius: 3 }}>
            30 jours
          </ToggleButton>
          <ToggleButton value={90} sx={{ px: 1.5, borderRadius: 3 }}>
            90 jours
          </ToggleButton>
        </ToggleButtonGroup>
      </Box>

      {total === 0 ? (
        <Box sx={{ py: 8, textAlign: 'center' }}>
          <Typography color="text.secondary">Aucune réservation sur cette période</Typography>
        </Box>
      ) : (
        <Box sx={{ width: '100%', height: 240 }}>
          <ResponsiveContainer>
            <AreaChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
              <defs>
                <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={color} stopOpacity={theme.palette.mode === 'dark' ? 0.45 : 0.3} />
                  <stop offset="100%" stopColor={color} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} stroke={theme.palette.divider} />
              <XAxis
                dataKey="day"
                tickFormatter={shortDate}
                minTickGap={28}
                tickLine={false}
                axisLine={false}
                tick={{ fill: theme.palette.text.secondary, fontSize: 12 }}
              />
              <YAxis
                width={48}
                tickFormatter={compactAriary}
                tickLine={false}
                axisLine={false}
                allowDecimals={false}
                tick={{ fill: theme.palette.text.secondary, fontSize: 12 }}
              />
              <Tooltip
                cursor={{ stroke: theme.palette.text.secondary, strokeDasharray: '4 4' }}
                content={({ active, payload }) => {
                  const point = active && payload?.[0]?.payload as Point | undefined;
                  if (!point) return null;
                  return (
                    <Box
                      sx={{
                        bgcolor: 'background.paper',
                        border: 1,
                        borderColor: 'divider',
                        borderRadius: 2,
                        px: 1.5,
                        py: 1,
                        boxShadow: 3,
                      }}
                    >
                      <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'capitalize' }}>
                        {longDate(point.day)}
                      </Typography>
                      <Typography sx={{ fontWeight: 700 }}>{format(point.cumulative)} Ar cumulés</Typography>
                      <Typography variant="caption" color="text.secondary" component="p">
                        {point.seats > 0
                          ? `Ce jour : ${format(point.amount)} Ar · ${format(point.seats)} place${point.seats > 1 ? 's' : ''}`
                          : 'Aucune réservation ce jour'}
                      </Typography>
                    </Box>
                  );
                }}
              />
              <Area
                type="monotone"
                dataKey="cumulative"
                stroke={color}
                strokeWidth={2}
                fill={`url(#${gradientId})`}
                activeDot={{ r: 5, stroke: theme.palette.background.paper, strokeWidth: 2 }}
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </Box>
      )}
    </Box>
  );
};
