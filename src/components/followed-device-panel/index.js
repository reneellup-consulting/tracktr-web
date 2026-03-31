/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useRef, useState } from 'react';
import { Marker, StreetViewPanorama } from '@react-google-maps/api';
import { connect, useDispatch, useSelector } from 'react-redux';
import {
  Button,
  ButtonGroup,
  Card,
  CardBody,
  CardTitle,
  Nav,
  NavItem,
  TabContent,
  TabPane,
  NavLink,
} from 'reactstrap';
import PerfectScrollbar from 'react-perfect-scrollbar';
import moment from 'moment';

import { followDevice } from '../../redux/actions/DevicesActions';

import { GetMarker } from '../../helpers/marker';

import { ReactComponent as Close } from '../../assets/svg/close.svg';
import { ReactComponent as Status } from '../../assets/svg/status.svg';

import FollowMap from './follow-map';

import './followed-device-panel.css';
import {
  GetMotionStatus,
  GetSpeedOrDuration,
  GetStatusColor,
} from '../../helpers/deviceStatuses';
import { formatPosition } from '../../helpers/formatter';
import FollowSpeedChart2 from './follow-speed-chart2';
import { ShowAddress } from '../../helpers/geocoder';
import { updateAddress } from '../../redux/actions/PositionActions';

import _ from 'lodash';

const FollowedDevicePanel = (props) => {
  let allDevices = useRef();
  let allPositions = useRef();
  const dispatch = useDispatch();
  const server = useSelector((state) => state.SessionReducer.server);
  const [selectedRadio, setSelectedRadio] = useState(1);
  const [currDevicePosition, setCurrDevicePosition] = useState(null);
  const [pano, setPano] = useState(true);
  const follow = useSelector((state) => state.DevicesReducer.follow);
  const devices = useSelector((state) =>
    Object.values(state.DevicesReducer.devices)
  );
  const positions = useSelector((state) =>
    Object.values(state.PositonsReducer.positions)
  );

  const [activeTab, setActiveTab] = useState('1');

  const [showMore, setShowMore] = useState(false);

  const createFeature = (deviceId) => {
    // http://www.google.com/maps/place/lat,lng
    const device = allDevices.current[deviceId];
    const filteredPos = _.filter(allPositions.current, { deviceId: device.id });
    const position = _.last(filteredPos);
    return {
      positionId: position.id,
      deviceId: device.id,
      name: device.name,
      category: device.category || 'default',
      status: device.status,
      time: moment(device.lastUpdate).format('lll'),
      motion: position.attributes.motion,
      bearing: position.course,
      latitude: position.latitude,
      longitude: position.longitude,
      coordinates: { lat: position.latitude, lon: position.longitude },
      gmaps: `http://www.google.com/maps/place/${position.latitude},${position.longitude}`,
      position: `${position.latitude.toFixed(
        6
      )}${'\u00b0'}, ${position.longitude.toFixed(6)}${'\u00b0'}`,
      address: position.address,
      // color: deviceColor(device),
    };
  };

  useEffect(() => {
    allDevices.current = props.data.DevicesReducer.devices;
    allPositions.current = props.data.PositonsReducer.positions;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [devices, positions]);

  useEffect(() => {
    if (follow) {
      const filteredPos = _.filter(allPositions.current, { deviceId: follow });
      const position = _.last(filteredPos);
      // eslint-disable-next-line no-undef
      const panoService = new google.maps.StreetViewService();
      // eslint-disable-next-line no-undef
      const location = new google.maps.LatLng(
        position.latitude,
        position.longitude
      );
      panoService.getPanorama(
        { location: location, radius: 50 },
        function (result, status) {
          // eslint-disable-next-line no-undef
          if (status === google.maps.StreetViewStatus.OK) {
            setPano(true);
          } else {
            setPano(false);
          }
        }
      );
      setCurrDevicePosition(position);
    }
  }, [follow, positions]);

  return (
    <div className={`panel-container ${follow ? '' : 'hide'}`}>
      <Card className='panel-card'>
        <CardBody className='followed'>
          <CardTitle className='panel-card-title'>
            <div className='device-name followed'>
              {follow ? createFeature(follow).name : 'None'}
            </div>
            <div>
              <ButtonGroup>
                <Button
                  className='btn-grp-icon lh'
                  onClick={() => setSelectedRadio(1)}
                  active={selectedRadio === 1}
                >
                  <i className='iconsminds-map-marker' />
                </Button>
                <Button
                  className='btn-grp-icon lh'
                  onClick={() => setSelectedRadio(2)}
                  active={selectedRadio === 2}
                >
                  <i className='iconsminds-road-2' />
                </Button>
                <Button
                  className='btn-grp-icon lh'
                  onClick={() => setSelectedRadio(3)}
                  active={selectedRadio === 3}
                >
                  <i className='iconsminds-gear' />
                </Button>
              </ButtonGroup>
              <Button
                className='close'
                onClick={() => dispatch(followDevice(null))}
              >
                <Close className='close' />
              </Button>
            </div>
          </CardTitle>
          {follow && (
            <div className='follow-map-card-left'>
              <span>
                <Status
                  fill={GetStatusColor(allDevices.current[follow].status)}
                />
              </span>
              {allPositions.current[follow]?.attributes.hasOwnProperty(
                'batteryLevel'
              ) && (
                <div className='px-1'>
                  {formatPosition(
                    allPositions.current[follow].attributes.batteryLevel,
                    'batteryLevel'
                  )}
                </div>
              )}
              {allPositions.current[follow]?.attributes.hasOwnProperty(
                'motion'
              ) && (
                <div
                  className={`device-motion ${
                    GetMotionStatus(
                      allPositions.current[follow].attributes.motion,
                      allDevices.current[follow].status
                    ) === 'moving'
                      ? 'moving'
                      : 'static'
                  }`}
                >
                  {GetMotionStatus(
                    allPositions.current[follow].attributes.motion,
                    allDevices.current[follow].status
                  ) + ' '}
                  {GetSpeedOrDuration(
                    allPositions.current[follow].attributes.motion,
                    allDevices.current[follow].status,
                    allPositions.current[follow].speed,
                    allDevices.current[follow].lastUpdate
                  )}
                </div>
              )}
            </div>
          )}
          <div className='follow-map-container px-1 pb-1'>
            <FollowMap
              server={server}
              isMarkerShown={false}
              // googleMapURL='https://maps.googleapis.com/maps/api/js?key=AIzaSyDbZCUHnRJDzsJ3Vbqv02ys61RSjagfgc0&v=3.exp&libraries=geometry,drawing,places'
              // loadingElement={<div style={{ height: `100%` }} />}
              // containerElement={<div style={{ height: `100%` }} />}
              // mapElement={<div style={{ height: `100%` }} />}
            >
              {follow ? (
                selectedRadio === 1 ? (
                  <Marker
                    position={{
                      lat: createFeature(follow).latitude,
                      lng: createFeature(follow).longitude,
                    }}
                    icon={GetMarker(createFeature(follow))}
                  />
                ) : selectedRadio === 2 && pano ? (
                  <StreetViewPanorama
                    position={{
                      lat: currDevicePosition.latitude,
                      lng: currDevicePosition.longitude,
                    }}
                    pov={{ heading: currDevicePosition.course, pitch: 0 }}
                    visible={true}
                  />
                ) : (
                  <Marker
                    position={{
                      lat: createFeature(follow).latitude,
                      lng: createFeature(follow).longitude,
                    }}
                    icon={GetMarker(createFeature(follow))}
                  />
                )
              ) : (
                ''
              )}
            </FollowMap>
          </div>
          <div className='follow-detail-container'>
            <Nav tabs className='follow-detail-tabs'>
              <NavItem>
                <NavLink
                  to='#'
                  location={{}}
                  className={`${activeTab === '1' && 'active'} first nav-link`}
                  onClick={() => {
                    setActiveTab('1');
                  }}
                >
                  Data
                </NavLink>
              </NavItem>
              <NavItem>
                <NavLink
                  to='#'
                  location={{}}
                  className={`${activeTab === '2' && 'active'} nav-link`}
                  onClick={() => {
                    setActiveTab('2');
                  }}
                >
                  Control
                </NavLink>
              </NavItem>
              <NavItem>
                <NavLink
                  to='#'
                  location={{}}
                  className={`${activeTab === '3' && 'active'} nav-link`}
                  onClick={() => {
                    setActiveTab('3');
                  }}
                >
                  Events
                </NavLink>
              </NavItem>
            </Nav>
            <TabContent activeTab={activeTab}>
              <TabPane tabId='1'>
                <div className='follow-detail-tab-container'>
                  <PerfectScrollbar
                    options={{ suppressScrollX: true, wheelPropagation: false }}
                  >
                    {follow ? (
                      <>
                        <table className='table table-sm table-borderless'>
                          <tbody>
                            <tr>
                              <td className='follow-detail-caption'>
                                <span className='text-small text-white'>
                                  Address:
                                </span>
                              </td>
                              <td>
                                {createFeature(follow).address ? (
                                  <span className='text-small text-white'>
                                    {createFeature(follow).address}
                                  </span>
                                ) : (
                                  <span
                                    className='text-small text-white show-address'
                                    onClick={() => {
                                      const address = ShowAddress(
                                        createFeature(follow).coordinates
                                      );
                                      let index = positions.findIndex(
                                        (pos) => pos.deviceId === follow
                                      );
                                      address.then((res) => {
                                        const updated_position = Object.assign(
                                          positions[index],
                                          { address: res }
                                        );
                                        dispatch(
                                          updateAddress(updated_position)
                                        );
                                      });
                                    }}
                                  >
                                    Show Address
                                  </span>
                                )}
                              </td>
                            </tr>
                            <tr>
                              <td className='follow-detail-caption'>
                                <span className='text-small text-white'>
                                  Position:
                                </span>
                              </td>
                              <td>
                                <a
                                  className='text-white'
                                  href={createFeature(follow).gmaps}
                                  target='_blank'
                                  rel='noopener noreferrer'
                                >
                                  {createFeature(follow).position}
                                </a>
                              </td>
                            </tr>
                            <tr>
                              <td className='follow-detail-caption'>
                                <span className='text-small text-white'>
                                  Time:
                                </span>
                              </td>
                              <td>
                                <span className='text-small text-white'>
                                  {createFeature(follow).time}
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td className='follow-detail-caption'>
                                <span className='text-small text-white'>
                                  Driver:
                                </span>
                              </td>
                              <td>
                                <span className='text-small text-white'>
                                  Not registered
                                </span>
                              </td>
                            </tr>
                            {/* Altitude */}
                            <tr className={showMore ? '' : 'd-none'}>
                              <td className='follow-detail-caption'>
                                <span className='text-small text-white'>
                                  Altitude:
                                </span>
                              </td>
                              <td>
                                <span className='text-small text-white'>
                                  18 m
                                </span>
                              </td>
                            </tr>
                            {/* Angle */}
                            <tr className={showMore ? '' : 'd-none'}>
                              <td className='follow-detail-caption'>
                                <span className='text-small text-white'>
                                  Angle:
                                </span>
                              </td>
                              <td>
                                <span className='text-small text-white'>
                                  {`97${'\u00b0'}`}
                                </span>
                              </td>
                            </tr>
                            {/* Odometer */}
                            <tr className={showMore ? '' : 'd-none'}>
                              <td className='follow-detail-caption'>
                                <span className='text-small text-white'>
                                  Odometer:
                                </span>
                              </td>
                              <td>
                                <span className='text-small text-white'>
                                  2335272 km
                                </span>
                              </td>
                            </tr>
                            {/* Engine Hours */}
                            <tr className={showMore ? '' : 'd-none'}>
                              <td className='follow-detail-caption'>
                                <span className='text-small text-white'>
                                  Engine Hours:
                                </span>
                              </td>
                              <td>
                                <span className='text-small text-white'>
                                  19383 h 47 min 14 s
                                </span>
                              </td>
                            </tr>
                            <tr className={showMore ? '' : 'd-none'}>
                              <td className='follow-detail-caption'>
                                <span className='text-small text-white'>
                                  Engine ID:
                                </span>
                              </td>
                              <td>
                                <span className='text-small text-white'>
                                  6545424558
                                </span>
                              </td>
                            </tr>
                            <tr className={showMore ? '' : 'd-none'}>
                              <td className='follow-detail-caption'>
                                <span className='text-small text-white'>
                                  Engine Type:
                                </span>
                              </td>
                              <td>
                                <span className='text-small text-white'>
                                  Diesel
                                </span>
                              </td>
                            </tr>
                            <tr className={showMore ? '' : 'd-none'}>
                              <td className='follow-detail-caption'>
                                <span className='text-small text-white'>
                                  Model:
                                </span>
                              </td>
                              <td>
                                <span className='text-small text-white'>
                                  Scania
                                </span>
                              </td>
                            </tr>
                            <tr className={showMore ? '' : 'd-none'}>
                              <td className='follow-detail-caption'>
                                <span className='text-small text-white'>
                                  Plate:
                                </span>
                              </td>
                              <td>
                                <span className='text-small text-white'>
                                  MAC 4697
                                </span>
                              </td>
                            </tr>
                            <tr className='no-bottom-border'>
                              <td colSpan='2'>
                                <i
                                  className={`${
                                    showMore
                                      ? 'simple-icon-arrow-up'
                                      : 'simple-icon-arrow-down'
                                  } text-white d-block w-100 text-center text-small`}
                                  onClick={() => {
                                    setShowMore(!showMore);
                                  }}
                                />
                              </td>
                            </tr>
                          </tbody>
                        </table>
                        <div className='speed-chart-container'>
                          <FollowSpeedChart2 follow={follow} />
                        </div>
                      </>
                    ) : (
                      ''
                    )}
                  </PerfectScrollbar>
                </div>
              </TabPane>
              <TabPane tabId='2'>
                <div className='follow-detail-tab-container'>Control Tab</div>
              </TabPane>
              <TabPane tabId='3'>
                <div className='follow-detail-tab-container'>Events Tab</div>
              </TabPane>
            </TabContent>
          </div>
        </CardBody>
      </Card>
    </div>
  );
};

const mapStateToProps = (state) => {
  return {
    data: state,
  };
};

export default connect(mapStateToProps)(FollowedDevicePanel);
