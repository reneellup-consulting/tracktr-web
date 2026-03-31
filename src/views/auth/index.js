import React, { Suspense } from 'react';
import { Switch, Route, Redirect } from 'react-router-dom';
import SimpleLayout from '../../layout/Simple';

const Login = React.lazy(() =>
  import(/* webpackChunkName: "auth-login" */ './login')
);
const ForgotPassword = React.lazy(() =>
  import(/* webpackChunkName: "auth-forgot-password" */ './forgot-password')
);
const ResetPassword = React.lazy(() =>
  import(/* webpackChunkName: "auth-reset-password" */ './reset-password')
);

const Auth = () => {
  return (
    <SimpleLayout>
      <Suspense fallback={<div className='loading' />}>
        <Switch>
          <Route path='/auth/login' render={(props) => <Login {...props} />} />
          <Route
            path='/auth/forgot-password'
            render={(props) => <ForgotPassword {...props} />}
          />
          <Route
            path='/auth/reset-password'
            render={(props) => <ResetPassword {...props} />}
          />
          <Redirect to='/error' />
        </Switch>
      </Suspense>
    </SimpleLayout>
  );
};

export default Auth;
