import { TextField, NumberField, BooleanField, EditButton, Show, SimpleShowLayout } from "react-admin";

export const TicketShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="ticketId"/>
      <TextField source="type" label="ticket type" />
      <NumberField source="price" label="Price (€)" />
      <NumberField source="availableQuantity" label="Availability" />
      <NumberField source="maxPerUser" label="PurchaseLimit" />
      <BooleanField source="ticketSales.soldQuantity" label="Actif ?" />
      <EditButton />
    </SimpleShowLayout>
  </Show>
);
