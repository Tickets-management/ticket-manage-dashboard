import { Chip } from '@mui/material';
import { useRecordContext } from 'react-admin';
import type { EventStatus } from '../../provider/event-data-provider';
import { EVENT_STATUS_CHOICES } from './eventStatusChoices';

const COLORS: Record<EventStatus, 'default' | 'success' | 'error'> = {
  Draft: 'default',
  Published: 'success',
  Canceled: 'error',
};

/** Statut d'un événement sous forme de pastille colorée */
export const EventStatusField = (_props: { label?: string; sortable?: boolean }) => {
  const record = useRecordContext<{ status: EventStatus }>();
  if (!record?.status) return null;
  const label = EVENT_STATUS_CHOICES.find((choice) => choice.id === record.status)?.name ?? record.status;
  return <Chip size="small" label={label} color={COLORS[record.status]} />;
};
