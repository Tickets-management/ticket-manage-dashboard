import { Show, SimpleShowLayout, TextField, DateField } from 'react-admin';

export const ReservationShow = () => {
  return (
    <Show>
      <SimpleShowLayout>
        <TextField source='reservationId' />
        <TextField source='ticketQuantity' />
        <TextField source='status' />
        <DateField source='reservationDate' />
        <TextField source='user.email' />
        <TextField source='ticket.type' />
      </SimpleShowLayout>
    </Show>
  );
};