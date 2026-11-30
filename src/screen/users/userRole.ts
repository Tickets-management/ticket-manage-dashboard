import type { Role } from '../../provider/user-data-provider';

export const ROLE_CHOICES: { id: Role; name: string }[] = [
  { id: 'ADMIN', name: 'Administrateur' },
  { id: 'USER', name: 'Utilisateur' },
];
