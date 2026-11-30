import { DateField, ImageField, Show, SimpleShowLayout, TextField } from 'react-admin';
import { EventStatusField } from './eventStatus';

export const EventShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="eventId" label="ID" />
      <TextField source="title" label="Titre" />
      <TextField source="description" label="Description" />
      <DateField source="date" label="Date" />
      <TextField source="time" label="Heure" />
      <TextField source="location" label="Lieu" />
      <EventStatusField label="Statut" />
      <TextField source="organizer" label="Organisateur" />
      <DateField source="createdAt" label="Créé le" showTime />
      <ImageField source="imageUrl" label="Image" emptyText="Aucune image" />
    </SimpleShowLayout>
  </Show>
);
