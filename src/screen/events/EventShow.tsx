import { Show, SimpleShowLayout, TextField } from 'react-admin';

export const EventShow = () => {
  return (
    <Show>
      <SimpleShowLayout>
        <TextField source='eventId' />
        <TextField source='date' />
        <TextField source='description' />
        <TextField source='location' />
        <TextField source='status' />
        <TextField source='time' />
        <TextField source='title' />
        <TextField source='id_organizer.name' />
        <TextField source='createdAt' />
        <TextField source='id_image.url' />
      </SimpleShowLayout>
    </Show>
  );
};