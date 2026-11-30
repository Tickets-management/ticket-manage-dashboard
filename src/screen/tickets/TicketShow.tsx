import { EditButton, NumberField, Show, SimpleShowLayout, TextField, TopToolbar } from 'react-admin';

const ariary = { style: 'currency', currency: 'MGA', maximumFractionDigits: 0 } as const;

export const TicketShow = () => (
  <Show actions={<TopToolbar><EditButton /></TopToolbar>}>
    <SimpleShowLayout>
      <TextField source="ticketId" label="ID" />
      <TextField source="type" label="Type" />
      <NumberField source="price" label="Prix" options={ariary} />
      <NumberField source="availableQuantity" label="Disponibles" />
      <NumberField source="maxPerUser" label="Limite / personne" />
      <NumberField source="soldQuantity" label="Vendus" />
    </SimpleShowLayout>
  </Show>
);
