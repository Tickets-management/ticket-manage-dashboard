import { Datagrid, DateField, List, TextField } from 'react-admin';

export const ReservationList = () => {
  return (
    <List sx={{width: 100}}>
      <Datagrid>
        <TextField source='reservationId' />
        <TextField source='ticketQuantity' />
        <TextField source='status' />
        <DateField source='reservationDate' />
        <TextField source='user.name' />
        <TextField source='user.email' />
        <TextField source='ticket.type' />
      </Datagrid>
    </List>
  );
};