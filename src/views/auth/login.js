import React, { useEffect, useState } from 'react';
import { NavLink, useHistory } from 'react-router-dom';
import { Card, Row, CardTitle, FormGroup, Label, Button } from 'reactstrap';
import { Colxx } from '../../components/common/CustomBootstrap';
import { Formik, Form, Field } from 'formik';
import { NotificationManager } from '../../components/common/react-notifications';

import { updateUser } from '../../redux/actions/SessionActions';

import IntlMessages from '../../helpers/IntlMessages';
import { useDispatch } from 'react-redux';

// const validatePassword = (value) => {
//   let error;
//   if (!value) {
//     error = 'Please enter your password';
//   } else if (value.length < 4) {
//     error = 'Value must be longer than 3 characters';
//   }
//   return error;
// };

// const validateEmail = (value) => {
//   let error;
//   if (!value) {
//     error = 'Please enter your email address';
//   } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(value)) {
//     error = 'Invalid email address';
//   }
//   return error;
// };

const Login = ({ loading, error, loginUserAction }) => {
  const dispatch = useDispatch();
  const history = useHistory();

  const [email] = useState('user');
  const [password] = useState('user');

  useEffect(() => {
    if (error) {
      NotificationManager.warning(error, 'Login Error', 3000, null, null, '');
    }
  }, [error]);

  const onUserLogin = async (values) => {
    if (!loading) {
      if (values.email !== '' && values.password !== '') {
        console.log(encodeURIComponent(values.password))
        const response = await fetch('/api/session', {
          method: 'POST',
          body: new URLSearchParams(`email=${encodeURIComponent(values.email)}&password=${encodeURIComponent(values.password)}`),
        });
        if (response.ok) {
          const user = await response.json();
          dispatch(updateUser(user));
          history.push('/');
        } else {
          // setFailed(true);
          // setPassword('');
        }
        // const auth = `email=${encodeURIComponent(
        //   values.email
        // )}&password=${encodeURIComponent(values.password)}`;
        // const axiosOptions = {
        //   headers: {
        //     'content-type': 'application/x-www-form-urlencoded'
        //   },
        // };
        // await axios
        //   .post(`/api/session`, auth, { axiosOptions, withCredentials: true })
        //   .then((response) => {
        //     console.log(response);
        //   })
        //   .catch((error) => {
        //     console.log(error);
        //   });
      }
    }
  };

  const initialValues = { email, password };

  return (
    <Row className='h-100'>
      <Colxx xxs='12' md='10' className='mx-auto my-auto'>
        <Card className='simple-card'>
          <div className='position-relative image-side'>
            <p className='text-white h2'>A COMPLETE FLEET TRACKING SOLUTION</p>
            <p className='text-white mb-0'>Yes, it is indeed!</p>
          </div>
          <div className='form-side'>
            <span className='logo-single' />
            <CardTitle className='mb-4'>
              <IntlMessages id='auth.login.title' />
            </CardTitle>
            <p className='mb-0 text-muted text-small mb-3'>
              Please use your credentials to login.
            </p>

            <Formik initialValues={initialValues} onSubmit={onUserLogin}>
              {({ errors, touched }) => (
                <Form className='av-tooltip tooltip-label-bottom'>
                  <FormGroup className='form-group has-float-label'>
                    <Label>E-mail</Label>
                    <Field
                      className='form-control'
                      name='email'
                      placeholder='Username or Email'
                      // validate={validateEmail}
                    />
                    {errors.email && touched.email && (
                      <div className='invalid-feedback d-block'>
                        {errors.email}
                      </div>
                    )}
                  </FormGroup>
                  <FormGroup className='form-group has-float-label'>
                    <Label>Password</Label>
                    <Field
                      className='form-control'
                      type='password'
                      name='password'
                      // validate={validatePassword}
                    />
                    {errors.password && touched.password && (
                      <div className='invalid-feedback d-block'>
                        {errors.password}
                      </div>
                    )}
                  </FormGroup>
                  <div className='d-flex justify-content-between align-items-center pt-2 pb-2'>
                    <NavLink to='/auth/forgot-password'>
                      Forgot password?
                    </NavLink>
                    <Button
                      color='primary'
                      className={`btn-shadow btn-multiple-state ${
                        loading ? 'show-spinner' : ''
                      }`}
                      size='lg'
                    >
                      <span className='spinner d-inline-block'>
                        <span className='bounce1' />
                        <span className='bounce2' />
                        <span className='bounce3' />
                      </span>
                      <span className='label'>LOGIN</span>
                    </Button>
                  </div>
                </Form>
              )}
            </Formik>
            <div className='pt-4'>
              <span className='text-muted text-small'>
                Copyright © 2021 Hypersolutions Philippines, All Rights Reserved
              </span>
            </div>
          </div>
        </Card>
      </Colxx>
    </Row>
  );
};

export default Login;
