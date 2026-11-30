import { Datagrid, EditButton, List, NumberField, TextField } from 'react-admin';

const ariary = { style: 'currency', currency: 'MGA', maximumFractionDigits: 0 } as const;

export const TicketList = () => (
  <List sort={{ field: 'eventTitle', order: 'ASC' }}>
    <Datagrid rowClick="show">
      <TextField source="eventTitle" label="Événement" />
      <TextField source="type" label="Type" />
      <NumberField source="price" label="Prix" options={ariary} />
      <NumberField source="availableQuantity" label="Disponibles" />
      <NumberField source="maxPerUser" label="Limite / personne" />
      <NumberField source="soldQuantity" label="Vendus" />
      <EditButton />
    </Datagrid>
  </List>
);
