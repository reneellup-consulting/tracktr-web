import React, { Suspense } from 'react';
import { Route, Switch, Redirect } from 'react-router-dom';
import MapLayout from '../../layout/Map';

const Map = React.lazy(() => import(/* webpackChunkName: "Map" */ './Map'));

const Limited = () => {
  return (
    <MapLayout>
      <Suspense fallback={<div className='loading' />}>
        <Switch>
          <Route path='/' render={(props) => <Map {...props} />} />
          <Redirect to='/error' />
        </Switch>
      </Suspense>
    </MapLayout>
  );
};

export default Limited;
