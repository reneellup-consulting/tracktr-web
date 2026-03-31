import React from 'react';
import { Row } from 'reactstrap';
import DeviceDataList from '../device-data-list';

const DevicesList = ({ devices }) => {
  return (
    <Row>
      {devices.map((device) => {
        return <DeviceDataList key={device.id} device={device} />;
      })}
    </Row>
  );
};

export default DevicesList;
