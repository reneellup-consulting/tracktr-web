import React, { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { Card, CardTitle, Row } from 'reactstrap';
import { Colxx } from '../../components/common/CustomBootstrap';

import IntlMessages from '../../helpers/IntlMessages';

const Error = () => {
  useEffect(() => {
    document.body.classList.add('background');
    document.body.classList.add('no-footer');

    return () => {
      document.body.classList.remove('background');
      document.body.classList.remove('no-footer');
    };
  }, []);

  return (
    <div className='fixed-background'>
      <main>
        <div className='container'>
          <Row className='h-100'>
            <Colxx xxs='12' md='10' className='mx-auto my-auto'>
              <Card className='simple-card'>
                <div className='position-relative image-side'>
                  <p className='text-white h2'>
                    A COMPLETE FLEET TRACKING SOLUTION
                  </p>
                  <p className='text-white mb-0'>Yes, it is indeed!</p>
                </div>
                <div className='form-side'>
                  <NavLink to='/' className='white'>
                    <span className='logo-single' />
                  </NavLink>
                  <CardTitle className='mb-4'>
                    <IntlMessages id='error.title' />
                  </CardTitle>
                  <p className='mb-0 text-muted text-small mb-0'>
                    <IntlMessages id='error.code' />
                  </p>
                  <p className='display-1 font-weight-bold mb-5'>404</p>
                  <NavLink to='/' className='btn btn-primary btn-shadow btn-lg'>
                    <IntlMessages id='error.back-home' />
                  </NavLink>
                  <div className='pt-5'>
                    <span className='text-muted text-small'>
                      Copyright © 2021 Hypersolutions Philippines, All Rights
                      Reserved
                    </span>
                  </div>
                </div>
              </Card>
            </Colxx>
          </Row>
        </div>
      </main>
    </div>
  );
};

export default Error;
