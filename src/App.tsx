import { Admin, CustomRoutes, Resource, useAuthProvider } from 'react-admin' 

import { dataProvider } from './data-provider'
import { Route } from 'react-router-dom';
import { UserList } from './screen/users/UserList'
import { UserShow } from './screen/users/UserShow'
import { UserEdit } from './screen/users/UserEdit'
import { EventList } from './screen/events/EventList'
import { EventShow } from './screen/events/EventShow'
import { EventEdit } from './screen/events/EventEdit'
import EventCreate from './screen/events/EventCreate'
import { ReservationList } from './screen/reservations/ReservationList'
//import './index.css'
//import './App.css'
import { ReservationShow } from './screen/reservations/ReservationShow';
import { ReservationEdit } from './screen/reservations/ReservationEdit';
import { TicketList } from './screen/tickets/TicketList';
import { TicketShow } from './screen/tickets/TicketShow';
import { TicketEdit } from './screen/tickets/TicketEdit';
import authProvider from './provider/auth-provider';

function App() {
  return (
    <Admin dataProvider={dataProvider} authProvider={authProvider}>
      <Resource name='users' list={UserList} show={UserShow} edit={UserEdit} />
      <Resource name='events' list={EventList} show={EventShow} edit={EventEdit} create={EventCreate}/>
      <Resource name='reservations' list={ReservationList} show={ReservationShow} edit={ReservationEdit}/>
      <Resource name='tickets' list={TicketList} show={TicketShow} edit={TicketEdit}/>
      <CustomRoutes>
        <Route path='/Graph'/>
      </CustomRoutes>
    </Admin>
  )
}

export default App
