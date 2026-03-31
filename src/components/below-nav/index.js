import React from 'react';
import { Button, ButtonGroup } from 'reactstrap';

import IntlMessages from '../../helpers/IntlMessages';

import './below-nav.css';

const BelowNav = () => {
  return (
    <div className='below-nav'>
      <div className='below-nav__container'>
        <Button className='center-map'>
          <i className='simple-icon-cursor' />
        </Button>
        <ButtonGroup className='below-nav-bgroup_container'>
          <Button className='bgroup-btn'>
            <i className='iconsminds-traffic-light' />
            <span><IntlMessages id='map.bottom.traffic' /></span>
          </Button>
          <Button className='bgroup-btn'>
            <i className='iconsminds-cloud-weather' />
            <span><IntlMessages id='map.bottom.weather' /></span>
          </Button>
          <Button className='bgroup-btn'>
            <i className='iconsminds-filter-2' />
            <span><IntlMessages id='map.bottom.filters' /></span>
          </Button>
          <Button className='bgroup-btn'>
            <i className='iconsminds-bookmark' />
            <span><IntlMessages id='map.bottom.bookmark' /></span>
          </Button>
          <Button className='bgroup-btn'>
            <i className='iconsminds-clock-back' />
            <span><IntlMessages id='map.bottom.playback' /></span>
          </Button>
        </ButtonGroup>
      </div>
    </div>
  );
};

export default BelowNav;
