import { Button, DateInput, Edit, NumberInput, SaveButton, ShowButton, SimpleForm, TextInput, Toolbar, TopToolbar } from 'react-admin';

export const ReservationEdit = () => (
    <Edit>
      <SimpleForm>
        <TextInput source='status' />
      </SimpleForm>
    </Edit>
);