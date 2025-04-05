import { List, Datagrid, TextField, NumberField, BooleanField, EditButton, useRecordContext } from "react-admin";

export const TicketList = () => (
  <List>
    <Datagrid>
      <TextField source="eventId" label="Event ID" />
      <TextField source="eventTitle" label="Event Name" />
      <TextField source="ticketId" label="Ticket ID" />
      <TextField source="type" label="Ticket Type" />
      <NumberField source="price" label="Price (€)" />
      <NumberField source="availableQuantity" label="Availability" />
      <NumberField source="maxPerUser" label="Purchase Limit" />
      <NumberField source="soldQuantity" label="Tickets Sold" />
      <BooleanField source="isActive" label="Active ?" />
      <EditButton />
    </Datagrid>
  </List>
);
