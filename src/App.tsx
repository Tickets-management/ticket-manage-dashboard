import { Admin, Resource } from 'react-admin' 

import { dataProvider } from './data-provider'
import { UserList } from './screen/users/UserList'
import { UserShow } from './screen/users/UserShow'
import { UserEdit } from './screen/users/UserEdit'
import { EventList } from './screen/events/EventList'
import { EventShow } from './screen/events/EventShow'
import { EventEdit } from './screen/events/EventEdit'
import EventCreate from './screen/events/EventCreate'

function App() {
  return (
    <Admin dataProvider={dataProvider}>
      <Resource name='users' list={UserList} show={UserShow} edit={UserEdit} />
      <Resource name='events' list={EventList} show={EventShow} edit={EventEdit} create={EventCreate}/>
    </Admin>
  )
}

export default App
