import { Admin, Resource } from 'react-admin';

import { dataProvider } from './data-provider';
import authProvider from './provider/auth-provider';
import { i18nProvider } from './i18n/i18n-provider';
import { UserList } from './screen/users/UserList';
import { UserShow } from './screen/users/UserShow';
import { UserEdit } from './screen/users/UserEdit';
import { EventList } from './screen/events/EventList';
import { EventShow } from './screen/events/EventShow';
import { EventEdit } from './screen/events/EventEdit';
import EventCreate from './screen/events/EventCreate';
import { ReservationList } from './screen/reservations/ReservationList';
import { ReservationShow } from './screen/reservations/ReservationShow';
import { ReservationEdit } from './screen/reservations/ReservationEdit';
import { TicketList } from './screen/tickets/TicketList';
import { TicketShow } from './screen/tickets/TicketShow';
import { TicketEdit } from './screen/tickets/TicketEdit';

function App() {
  return (
    <Admin
      title="Tickets Manage"
      dataProvider={dataProvider}
      authProvider={authProvider}
      i18nProvider={i18nProvider}
      requireAuth
    >
      <Resource name="events" options={{ label: 'Événements' }} list={EventList} show={EventShow} edit={EventEdit} create={EventCreate} />
      <Resource name="tickets" options={{ label: 'Billets' }} list={TicketList} show={TicketShow} edit={TicketEdit} />
      <Resource name="reservations" options={{ label: 'Réservations' }} list={ReservationList} show={ReservationShow} edit={ReservationEdit} />
      <Resource name="users" options={{ label: 'Utilisateurs' }} list={UserList} show={UserShow} edit={UserEdit} />
    </Admin>
  );
}

export default App;
