import React, { Suspense } from 'react';
import { Route, Switch, Redirect } from 'react-router-dom'
import DefaultLayout from '../../layout/Default';

const Assets = React.lazy(() =>
  import(/* webpackChunkName: "Assets" */ './Assets')
);

const Devices = React.lazy(() =>
  import(/* webpackChunkName: "Devices" */ './Devices')
);

const Maintenance = React.lazy(() =>
  import(/* webpackChunkName: "Maintenance" */ './Maintenance')
);

const Reports = React.lazy(() =>
  import(/* webpackChunkName: "Reports" */ './Reports')
);

const Trips = React.lazy(() =>
  import(/* webpackChunkName: "Trips" */ './Trips')
);

const App = ( {match}) => {
  console.log(match)
    return (
      <DefaultLayout>
        <Suspense fallback={<div>Loading...</div>}>
          <Switch>
            <Route path='/app/assets' render={(props) => <Assets {...props} />} />
            <Route path='/app/devices' render={(props) => <Devices {...props} />} />
            <Route path='/app/maintenance' render={(props) => <Maintenance {...props} />}/>
            <Route path='/app/reports' render={(props) => <Reports {...props} />} />
            <Route path='/app/trips' render={(props) => <Trips {...props} />} />
            <Redirect to='/error' />
          </Switch>
        </Suspense>
      </DefaultLayout>
    );
}

export default App