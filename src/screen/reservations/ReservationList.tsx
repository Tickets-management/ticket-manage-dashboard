import { Datagrid, DateField, List, NumberField, SelectField, TextField } from 'react-admin';
import { RESERVATION_STATUS_CHOICES } from './reservationStatus';

export const ReservationList = () => (
  <List sort={{ field: 'reservationDate', order: 'DESC' }}>
    <Datagrid rowClick="show">
      <TextField source="reservationId" label="ID" />
      <DateField source="reservationDate" label="Date" showTime />
      <TextField source="ticket.type" label="Billet" sortable={false} />
      <NumberField source="ticketQuantity" label="Quantité" />
      <TextField source="user.name" label="Client" sortable={false} />
      <TextField source="user.email" label="Email" sortable={false} />
      <SelectField source="status" label="Statut" choices={RESERVATION_STATUS_CHOICES} />
    </Datagrid>
  </List>
);
