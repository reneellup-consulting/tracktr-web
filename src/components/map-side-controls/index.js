import React from 'react';
import { Button } from 'reactstrap';

import './map-side-controls.css';

import { ReactComponent as Plus } from '../../assets/svg/plus.svg';
import { ReactComponent as Minus } from '../../assets/svg/minus.svg';
import { ReactComponent as Geofence } from '../../assets/svg/geofence.svg';

const MapSideControls = () => {
  return (
    <div className='map-side-control__container'>
      <Button className='map-side-control-btn circle'>
        <i className='simple-icon-cursor' />
      </Button>
      <Button className='map-side-control-btn'>
        <Plus className='svg-icon' />
      </Button>
      <Button className='map-side-control-btn'>
        <Minus className='svg-icon' />
      </Button>
      <Button className='map-side-control-btn mt-3'>
        <i className='simple-icon-size-fullscreen' />
      </Button>
      <Button className='map-side-control-btn addl'>
        <i className='iconsminds-traffic-light' />
      </Button>
      <Button className='map-side-control-btn addl'>
        <i className='iconsminds-clock-back' />
      </Button>
      <Button className='map-side-control-btn addl'>
        <i className='iconsminds-location-2' />
      </Button>
      <Button className='map-side-control-btn'>
        <Geofence className='svg-icon' />
      </Button>
    </div>
  );
};

export default MapSideControls;
