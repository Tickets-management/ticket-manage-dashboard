import { useGetList } from 'react-admin';

/** Liste des événements pour les filtres « Événement » des billets et des réservations */
export const useEventChoices = () => {
  const { data = [] } = useGetList('events', {
    pagination: { page: 1, perPage: 1000 },
    sort: { field: 'date', order: 'ASC' },
  });
  return data.map((event) => ({ id: event.id, name: event.title as string }));
};
