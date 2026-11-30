import { Edit, required, SelectInput, SimpleForm, TextField } from 'react-admin';
import { RESERVATION_STATUS_CHOICES } from './reservationStatus';

/** Seul le statut d'une réservation est modifiable */
export const ReservationEdit = () => (
  <Edit mutationMode="pessimistic">
    <SimpleForm>
      <TextField source="user.email" label="Client" />
      <TextField source="ticket.type" label="Billet" />
      <SelectInput source="status" label="Statut" choices={RESERVATION_STATUS_CHOICES} validate={required()} />
    </SimpleForm>
  </Edit>
);
