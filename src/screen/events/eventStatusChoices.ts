import type { EventStatus } from '../../provider/event-data-provider';

export const EVENT_STATUS_CHOICES: { id: EventStatus; name: string }[] = [
  { id: 'Draft', name: 'Brouillon' },
  { id: 'Published', name: 'Publié' },
  { id: 'Canceled', name: 'Annulé' },
];
