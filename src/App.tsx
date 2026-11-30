import { Admin, Resource } from 'react-admin';
import EventIcon from '@mui/icons-material/Event';
import ConfirmationNumberIcon from '@mui/icons-material/ConfirmationNumber';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import PeopleIcon from '@mui/icons-material/People';

import { dataProvider } from './data-provider';
import authProvider from './provider/auth-provider';
import { i18nProvider } from './i18n/i18n-provider';
import { Dashboard } from './screen/dashboard/Dashboard';
import { AppLayout } from './layout/AppLayout';
import { LoginPage } from './layout/LoginPage';
import { horizonDarkTheme, horizonLightTheme } from './theme/horizonTheme';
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
      dashboard={Dashboard}
      layout={AppLayout}
      loginPage={LoginPage}
      theme={horizonLightTheme}
      darkTheme={horizonDarkTheme}
      requireAuth
    >
      <Resource name="events" icon={EventIcon} options={{ label: 'Événements' }} list={EventList} show={EventShow} edit={EventEdit} create={EventCreate} />
      <Resource name="tickets" icon={ConfirmationNumberIcon} options={{ label: 'Billets' }} list={TicketList} show={TicketShow} edit={TicketEdit} />
      <Resource name="reservations" icon={ReceiptLongIcon} options={{ label: 'Réservations' }} list={ReservationList} show={ReservationShow} edit={ReservationEdit} />
      <Resource name="users" icon={PeopleIcon} options={{ label: 'Utilisateurs' }} list={UserList} show={UserShow} edit={UserEdit} />
    </Admin>
  );
}

export default App;
