import React from 'react'
import { Card, CardBody, Col } from 'reactstrap';

import { ReactComponent as Motor} from '../../assets/svg/motor.svg'
import { ReactComponent as Status} from '../../assets/svg/status.svg'

import './assets-data-list.css';

const AssetsDataList = ({ asset }) => {
  return (
    <Col xs='12'>
      <Card className='asset-card'>
        <CardBody className='asset-card-body'>
          <div className='asset-name'>{asset.name}</div>
          <div className='asset-card-right'>
            <span className='px-1'>
              <Motor
                stroke={`${asset.engine === 'on' ? '#70E000' : '#DC2F02'}`}
              />
            </span>
            <span className='px-1'>
              <Status
                fill={`${
                  asset.status === 'online'
                    ? '#70E000'
                    : asset.status === 'offline'
                    ? '#DC2F02'
                    : '#1C1F22'
                }`}
              />
            </span>
            <div className={`asset-duration ${asset.movement === 'moving' ? 'moving' : 'stopped'}`}>{asset.duration}</div>
          </div>
        </CardBody>
      </Card>
    </Col>
  );
};

export default AssetsDataList
