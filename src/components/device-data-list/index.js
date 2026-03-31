import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Card, CardBody, Col } from 'reactstrap';
import { selectDevice, followDevice } from '../../redux/actions/DevicesActions';
import { ReactComponent as Status } from '../../assets/svg/status.svg';
import { formatPosition } from '../../helpers/formatter';

import './device-data-list.css';
import {
  GetMotionStatus,
  GetSpeedOrDuration,
  GetStatusColor,
} from '../../helpers/deviceStatuses';

const DeviceDataList = ({ device }) => {
  const dispatch = useDispatch();
  const position = useSelector(
    (state) => state.PositonsReducer.positions[device.id]
  );
  return (
    <Col xs='12'>
      <Card
        className='device-card'
        onClick={() => {
          dispatch(selectDevice(device.id));
          dispatch(followDevice(null));
        }}
      >
        <CardBody className='device-card-body'>
          <div className='device-name'>{device.name}</div>
          <div className='device-card-left'>
            <span>
              <Status fill={GetStatusColor(device.status)} />
            </span>
            {position?.attributes.hasOwnProperty('batteryLevel') && (
              <div className='px-1'>
                {formatPosition(
                  position.attributes.batteryLevel,
                  'batteryLevel'
                )}
              </div>
            )}
            {position?.attributes.hasOwnProperty('motion') && (
              <div
                className={`device-motion ${
                  GetMotionStatus(position.attributes.motion, device.status) ===
                  'moving'
                    ? 'moving'
                    : 'static'
                }`}
              >
                {GetMotionStatus(position.attributes.motion, device.status) +
                  ' '}
                {GetSpeedOrDuration(
                  position.attributes.motion,
                  device.status,
                  position.speed,
                  device.lastUpdate
                )}
              </div>
            )}
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default DeviceDataList;
