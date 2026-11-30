import type { Tone } from './SoftChip';

/** Libellés et couleurs des pastilles, partagés par les listes et les fiches */
export const EVENT_STATUS: Record<string, [string, Tone]> = {
  Draft: ['Brouillon', 'neutral'],
  Published: ['Publié', 'success'],
  Canceled: ['Annulé', 'error'],
};

export const RESERVATION_STATUS: Record<string, [string, Tone]> = {
  Pending: ['En attente', 'warning'],
  Validated: ['Validée', 'success'],
  Rejected: ['Annulée', 'error'],
  Archived: ['Archivée', 'neutral'],
};

export const TICKET_TYPE: Record<string, [string, Tone]> = {
  VIP: ['VIP', 'brand'],
  Standard: ['Standard', 'neutral'],
  Early_Bird: ['Early Bird', 'warning'],
};

export const ROLE: Record<string, [string, Tone]> = {
  ADMIN: ['Administrateur', 'brand'],
  USER: ['Utilisateur', 'neutral'],
};
