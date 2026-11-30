import { Box, Typography, useMediaQuery, useTheme } from '@mui/material';
import { Bar, BarChart, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { YAxisTickContentProps } from 'recharts';
import { barColor } from './chartColors';

interface RankedBarChartProps {
  data: { name: string; value: number }[];
  /** Unité affichée dans l'infobulle, ex. « places » */
  unit: string;
  emptyText: string;
}

// séparateur de milliers : espace insécable classique (l'espace fine de fr-FR n'existe pas dans DM Sans)
const formatNumber = (value: number) => value.toLocaleString('fr-FR').replace(/\u202f/g, '\u00a0');

/**
 * Barres horizontales sur une même ligne de base (une seule série) : la valeur est écrite au bout
 * de chaque barre, l'infobulle répète le nom complet au survol.
 */
export const RankedBarChart = ({ data, unit, emptyText }: RankedBarChartProps) => {
  const theme = useTheme();
  // colonne des noms plus étroite sur mobile ; un nom trop long est abrégé (nom complet dans l'infobulle)
  const compact = useMediaQuery(theme.breakpoints.down('sm'));
  const labelWidth = compact ? 120 : 220;
  const maxChars = compact ? 15 : 28;
  const total = data.reduce((sum, item) => sum + item.value, 0);

  if (total === 0) {
    return (
      <Box sx={{ py: 6, textAlign: 'center' }}>
        <Typography color="text.secondary">{emptyText}</Typography>
      </Box>
    );
  }

  const rowHeight = 40;
  return (
    <Box sx={{ width: '100%', height: data.length * rowHeight + 16 }}>
      <ResponsiveContainer>
        <BarChart data={data} layout="vertical" margin={{ top: 4, right: 56, bottom: 4, left: 8 }} barCategoryGap={12}>
          <XAxis type="number" hide domain={[0, 'dataMax']} />
          <YAxis
            type="category"
            dataKey="name"
            width={labelWidth}
            tickLine={false}
            axisLine={false}
            // une seule ligne par nom (Recharts découpe sinon les étiquettes longues sur plusieurs lignes)
            tick={({ x, y, payload }: YAxisTickContentProps) => {
              const name = String(payload.value);
              return (
                <text x={x} y={y} dy={4} textAnchor="end" fill={theme.palette.text.secondary} fontSize={13}>
                  {name.length > maxChars ? `${name.slice(0, maxChars - 1)}…` : name}
                </text>
              );
            }}
          />
          <Tooltip
            cursor={{ fill: theme.palette.action.hover }}
            formatter={(value) => [`${formatNumber(Number(value))} ${unit}`, '']}
            separator=""
            contentStyle={{
              background: theme.palette.background.paper,
              border: `1px solid ${theme.palette.divider}`,
              borderRadius: 8,
              color: theme.palette.text.primary,
            }}
            labelStyle={{ color: theme.palette.text.primary, fontWeight: 600 }}
          />
          <Bar dataKey="value" fill={barColor(theme)} radius={[0, 4, 4, 0]} maxBarSize={16} isAnimationActive={false}>
            <LabelList
              dataKey="value"
              position="right"
              formatter={(value: unknown) => formatNumber(Number(value))}
              style={{ fill: theme.palette.text.primary, fontSize: 13 }}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </Box>
  );
};
