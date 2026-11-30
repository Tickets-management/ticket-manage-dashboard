import { DateField, NumberField, SelectField, Show, SimpleShowLayout, TextField } from 'react-admin';
import { RESERVATION_STATUS_CHOICES } from './reservationStatus';

export const ReservationShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="reservationId" label="ID" />
      <DateField source="reservationDate" label="Date" showTime locales="fr-FR" />
      <TextField source="ticket.type" label="Billet" />
      <NumberField source="ticketQuantity" label="Quantité" locales="fr-FR" />
      <TextField source="user.name" label="Client" />
      <TextField source="user.email" label="Email" />
      <SelectField source="status" label="Statut" choices={RESERVATION_STATUS_CHOICES} />
    </SimpleShowLayout>
  </Show>
);
