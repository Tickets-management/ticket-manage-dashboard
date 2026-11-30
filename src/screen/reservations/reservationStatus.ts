import type { ReservationStatus } from '../../provider/reservation-data-provider';

export const RESERVATION_STATUS_CHOICES: { id: ReservationStatus; name: string }[] = [
  { id: 'Pending', name: 'En attente' },
  { id: 'Validated', name: 'Validée' },
  { id: 'Rejected', name: 'Annulée' },
  { id: 'Archived', name: 'Archivée' },
];
