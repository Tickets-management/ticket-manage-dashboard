import { Datagrid, DateField, List, NumberField, SelectField, TextField } from 'react-admin';
import { RESERVATION_STATUS_CHOICES } from './reservationStatus';
import { TICKET_TYPE_CHOICES } from '../tickets/ticketType';

export const ReservationList = () => (
  <List sort={{ field: 'reservationDate', order: 'DESC' }}>
    <Datagrid rowClick="show">
      <TextField source="reservationId" label="ID" />
      <DateField source="reservationDate" label="Date" showTime locales="fr-FR" />
      <SelectField source="ticket.type" label="Billet" choices={TICKET_TYPE_CHOICES} sortable={false} />
      <NumberField source="ticketQuantity" label="Quantité" locales="fr-FR" />
      <TextField source="user.name" label="Client" sortable={false} />
      <TextField source="user.email" label="Email" sortable={false} />
      <SelectField source="status" label="Statut" choices={RESERVATION_STATUS_CHOICES} />
    </Datagrid>
  </List>
);
