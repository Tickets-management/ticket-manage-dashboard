import { Datagrid, List, TextField } from 'react-admin';

export const EventList = () => {
  return (
    <List>
      <Datagrid>
        <TextField source='eventId' />
        <TextField source='date' />
        <TextField source='description' />
        <TextField source='location' />
        <TextField source='status' />
        <TextField source='time' />
        <TextField source='title' />
        <TextField source='id_organizer.name' />
        <TextField source='createdAt' />
      </Datagrid>
    </List>
  );
};