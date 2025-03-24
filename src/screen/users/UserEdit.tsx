import { Button, DateInput, Edit, NumberInput, SaveButton, ShowButton, SimpleForm, TextInput, Toolbar, TopToolbar } from 'react-admin';

export const UserEdit = () => (
    <Edit>
      <SimpleForm>
        <TextInput disabled label='Id' source='idUser' />
        <TextInput source='name' />
        <TextInput source='email' />
        <DateInput source='createdAt' />
        <TextInput source='role' />
      </SimpleForm>
    </Edit>
);