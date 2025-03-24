import { DateInput, Edit, FileInput, SimpleForm, TextInput, TimeInput } from 'react-admin';

export const EventEdit = () => (
    <Edit>
      <SimpleForm>
        <TextInput source='eventId' />
        <DateInput source='date' />
        <TextInput source='description' />
        <TextInput source='location' />
        <TextInput source='status' />
        <TimeInput source='time' />
        <TextInput source='title' />
        <TextInput source='id_organizer.name' />
        <DateInput source='created_at' />
        <FileInput source='id_image.url' />
      </SimpleForm>
    </Edit>
);