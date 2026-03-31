import React, { Suspense } from 'react';
import { IntlProvider } from 'react-intl';
import { connect } from 'react-redux';

import { Route, Switch, Redirect, withRouter } from 'react-router-dom';
import CachingController from './CachingController';
import AppLocale from './lang';
import SocketController from './SocketController';

const ViewMap = React.lazy(() =>
  import(/* webpackChunkName: "views-map" */ './views/map')
);

const ViewApp = React.lazy(() =>
  import(/* webpackChunkName: "views-app" */ './views/app')
);

const ViewAuth = React.lazy(() =>
  import(/* webpackChunkName: "views-auth" */ './views/auth')
);

// TODO: Add the route for the limited view
const LimitedView = React.lazy(() =>
  import(/* webpackChunkName: "views-auth" */ './views/limited')
);

const ViewError = React.lazy(() =>
  import(/* webpackChunkName: "views-error" */ './views/other/error')
);

const App = ({ locale, server, user }) => {
  const currentAppLocale = AppLocale[locale];
  const initialized = !!server && !!user;

  return (
    <IntlProvider
      locale={currentAppLocale.locale}
      messages={currentAppLocale.messages}
    >
      <SocketController />
      <CachingController />
      <Suspense fallback={<div className='loading' />}>
        <Switch>
          <Route path='/auth' component={ViewAuth} />
        </Switch>
        {!initialized ? (
          <Suspense fallback={<div className='loading' />}></Suspense>
        ) : (
          <Switch>
            {/* Add the route for the limited view */}
            <Route path='/shared/limited/:id' component={LimitedView} />
            <Route path='/' exact component={ViewMap} />
            <Route path='/app' component={ViewApp} />
            <Route path='/error' exact component={ViewError} />
            <Redirect to='/error' />
          </Switch>
        )}
      </Suspense>
    </IntlProvider>
  );
};

const mapStateToProps = (props) => {
  const { locale } = props.SettingsReducer;
  const { server, user } = props.SessionReducer;

  return { locale, server, user };
};

const mapActionsToProps = {};

export default withRouter(connect(mapStateToProps, mapActionsToProps)(App));
