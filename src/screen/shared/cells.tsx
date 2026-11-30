import { Avatar, Box, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { useRecordContext } from 'react-admin';
import { horizon } from '../../theme/horizonTheme';
import { SoftChip, type Tone } from './SoftChip';

/** Propriétés lues par Datagrid (en-tête, tri) : les composants ne s'en servent pas eux-mêmes */
type Props = { source?: string; label?: string; sortable?: boolean; sortBy?: string };

const read = (record: Record<string, unknown> | undefined, path: string) =>
  path.split('.').reduce<unknown>((value, key) => (value as Record<string, unknown> | undefined)?.[key], record);

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');

/** Avatar à initiales + nom en gras + email en dessous */
export const PersonField = ({ nameSource, emailSource }: Props & { nameSource: string; emailSource: string }) => {
  const record = useRecordContext();
  if (!record) return null;
  const name = String(read(record, nameSource) ?? '—');
  const email = String(read(record, emailSource) ?? '');
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, minWidth: 0 }}>
      <Avatar
        sx={(theme) => ({
          width: 36,
          height: 36,
          fontSize: 14,
          fontWeight: 700,
          color: theme.palette.mode === 'dark' ? horizon.brandDark : horizon.brand,
          bgcolor: alpha(theme.palette.mode === 'dark' ? horizon.brandDark : horizon.brand, 0.12),
        })}
      >
        {initials(name)}
      </Avatar>
      <Box sx={{ minWidth: 0 }}>
        <Typography variant="body2" sx={{ fontWeight: 700 }} noWrap>
          {name}
        </Typography>
        <Typography variant="caption" color="text.secondary" noWrap component="p">
          {email}
        </Typography>
      </Box>
    </Box>
  );
};

/** Titre en gras + ligne secondaire (ex. événement + lieu) ; secondaryMap traduit la valeur secondaire */
export const TwoLineField = ({
  primary,
  secondary,
  secondaryMap,
}: Props & { primary: string; secondary: string; secondaryMap?: Record<string, [string, Tone]> }) => {
  const record = useRecordContext();
  if (!record) return null;
  const secondaryValue = String(read(record, secondary) ?? '');
  return (
    <Box sx={{ minWidth: 0 }}>
      <Typography variant="body2" sx={{ fontWeight: 700 }}>
        {String(read(record, primary) ?? '—')}
      </Typography>
      <Typography variant="caption" color="text.secondary" component="p">
        {secondaryMap?.[secondaryValue]?.[0] ?? secondaryValue}
      </Typography>
    </Box>
  );
};

const dayFormat = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' });
const timeFormat = new Intl.DateTimeFormat('fr-FR', { hour: '2-digit', minute: '2-digit' });

/** « 29 nov. 2026 » et l'heure en dessous ; accepte une date ISO ou une date + une heure séparées */
export const DateTimeField = ({ source, timeSource }: Props & { source: string; timeSource?: string }) => {
  const record = useRecordContext();
  const value = record ? (read(record, source) as string | null | undefined) : null;
  if (!value) return null;
  const date = timeSource ? new Date(`${value}T00:00:00`) : new Date(value);
  const time = timeSource ? String(read(record, timeSource) ?? '').slice(0, 5) : timeFormat.format(date);
  return (
    <Box>
      <Typography variant="body2" sx={{ whiteSpace: 'nowrap' }}>
        {dayFormat.format(date)}
      </Typography>
      <Typography variant="caption" color="text.secondary" component="p">
        {time}
      </Typography>
    </Box>
  );
};

/** Pastille selon la valeur d'un champ, d'après une table { valeur: [libellé, ton] } */
export const ChipField = ({ source, map }: Props & { source: string; map: Record<string, [string, Tone]> }) => {
  const record = useRecordContext();
  const value = record ? String(read(record, source) ?? '') : '';
  if (!value) return null;
  const [label, tone] = map[value] ?? [value, 'neutral'];
  return <SoftChip label={label} tone={tone} />;
};

/** Montant en ariary, aligné à droite */
export const AmountField = ({ source }: Props & { source: string }) => {
  const record = useRecordContext();
  const value = Number(record ? read(record, source) : 0);
  return (
    <Typography variant="body2" sx={{ fontWeight: 600, whiteSpace: 'nowrap', textAlign: 'right' }}>
      {value.toLocaleString('fr-FR').replace(/\u202f/g, '\u00a0')} Ar
    </Typography>
  );
};
