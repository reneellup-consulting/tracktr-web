import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Badge, Card, CardBody, Col, CustomInput } from 'reactstrap';
import { ReactComponent as Status } from '../../assets/svg/status.svg';
import {
  GetMotionStatus,
  GetSpeedOrDuration,
  GetStatusColor,
} from '../../helpers/deviceStatuses';
import { formatPosition } from '../../helpers/formatter';
import {
  followDevice,
  selectDevice,
  showRoutesFilter,
} from '../../redux/actions/DevicesActions';
import { getHistoryFilter } from '../../helpers/history';

import './map-assets-panel.css';

// import 'react-contexify/dist/ReactContexify.css';
import {
  animation,
  Item,
  Menu,
  Submenu,
  theme,
  useContextMenu,
} from 'react-contexify';
import EditAssetModal from '../../containers/assets/EditAssetModal';
import RoutesHistoryModal from '../../containers/history/RoutesHistoryModal';
import moment from 'moment';
import _ from 'lodash';
import { useEffectAsync } from '../../helpers/useEffectAsync';
import ShareAssetPosition from '../../containers/assets/ShareAssetPosition';

const MENU_ID = 'menu-id';

const CustomArrow = () => {
  return <i className='simple-icon-arrow-right' />;
};

const getIndex = (value, arr, prop) => {
  for (let i = 0; i < arr.length; i += 1) {
    if (arr[i][prop] === value) {
      return i;
    }
  }
  return -1;
};

const AssetRow = ({
  data,
  isSelect,
  onCheckItem,
  handleChangeSelectAll,
  groupChecked,
  indeterminate,
  handleExpand,
  expand,
  group = false,
}) => {
  const [modalEditAssetOpen, setModalEditAssetOpen] = useState(false);
  const [modalRoutesHistoryOpen, setModalRoutesHistoryOpen] = useState(false);
  const [assetToEdit, setAssetToEdit] = useState();
  const [filtered, setFiltered] = useState(false);
  const [eventsHistory, setEventsHistory] = useState([]);
  const [routesHistory, setRoutesHistory] = useState();
  const [summary, setSummary] = useState([]);
  const [loading, setLoading] = useState(false);
  // setModalSharePositionOpen(true);
  const [modalSharePositionOpen, setModalSharePositionOpen] = useState(false);
  // setPositionToShare({});
  const [postitionToShareDetails, setPostitionToShareDetails] = useState(null);

  // let allPositions = useRef();

  const dispatch = useDispatch();
  const position = useSelector(
    (state) => state.PositonsReducer.positions[data.id]
  );

  const devices = useSelector((state) =>
    Object.values(state.DevicesReducer.devices)
  );

  const positions = useSelector((state) =>
    Object.values(state.PositonsReducer.positions)
  );

  const device = useSelector((state) => state.DevicesReducer.devices[data.id]);

  const followed = useSelector((state) => state.DevicesReducer.follow);

  const srFilter = useSelector(
    // eslint-disable-next-line no-undef
    (state) => state.DevicesReducer.showRoutesFilter
  );

  // useEffect(() => {
  //   allPositions.current = data.PositonsReducer.positions;
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [positions]);

  useEffectAsync(async () => {
    if (srFilter) {
      let routes = {};
      const from = moment(srFilter.from).toISOString();
      const to = moment(srFilter.to).toISOString();
      const response = await fetch(
        `/api/reports/route?deviceId=${srFilter.deviceId}&type=alarm&from=${from}&to=${to}`
      );
      if (response.ok) {
        const data = await response.json();
        routes = {
          start: data[0],
          stop: data[data.length - 1],
          positions: data,
        };
        setRoutesHistory(routes);
      }

      // Get Filter Summary
      const response1 = await fetch(
        `/api/reports/summary?deviceId=${srFilter.deviceId}&type=alarm&from=${from}&to=${to}`
      );
      if (response1.ok) {
        const data1 = await response1.json();
        setSummary(data1);
      }
    }
  }, [srFilter]);

  useEffectAsync(async () => {
    if (routesHistory && srFilter) {
      // let events, trips, stops;
      let buff = [];
      const from = moment(srFilter.from).toISOString();
      const to = moment(srFilter.to).toISOString();
      console.log(`${srFilter.deviceId}&type=alarm&from=${from}&to=${to}`);
      // Events
      const response1 = await fetch(
        `/api/reports/events?deviceId=${srFilter.deviceId}&type=alarm&from=${from}&to=${to}`
      );
      if (response1.ok) {
        const data = await response1.json();
        if (!_.isEmpty(data)) {
          data.forEach((event) => {
            if (checkValid(event.positionId)) {
              const e = {
                time: event.eventTime,
                positionId: event.positionId,
                type: event.type,
                information: event.attributes.hasOwnProperty('alarm')
                  ? event.attributes.alarm
                  : '',
                coordinates: getPosCoordinates(event.positionId),
                data: event,
              };
              buff.push(e);
            }
          });
        }
      }

      // Trips
      const response2 = await fetch(
        `/api/reports/trips?deviceId=${srFilter.deviceId}&type=trips&from=${from}&to=${to}`
      );
      if (response2.ok) {
        const data = await response2.json();
        if (!_.isEmpty(data)) {
          data.forEach((trip) => {
            const s = {
              time: trip.startTime,
              positionId: trip.startPositionId,
              type: 'trip-start',
              information: `Started`,
              coordinates: getPosCoordinates(trip.startPositionId),
              data: trip,
            };
            const e = {
              time: trip.endTime,
              positionId: trip.endPositionId,
              type: 'trip-end',
              information: `Ended @ ${moment
                .duration(trip.duration, 'milliseconds')
                .humanize()}`,
              coordinates: getPosCoordinates(trip.endPositionId),
              data: trip,
            };
            buff.push(s);
            buff.push(e);
          });
        }
      }

      // Stops
      const response3 = await fetch(
        `/api/reports/stops?deviceId=${srFilter.deviceId}&type=stops&from=${from}&to=${to}`
      );
      if (response3.ok) {
        const data = await response3.json();
        if (!_.isEmpty(data)) {
          data.forEach((stop) => {
            const e = {
              time: stop.startTime,
              positionId: stop.positionId,
              type: 'park',
              information: `${moment
                .duration(stop.duration, 'milliseconds')
                .humanize()}`,
              coordinates: getPosCoordinates(stop.positionId),
              data: stop,
            };
            buff.push(e);
          });
        }
      }
      if (routesHistory.start) {
        const stop = {
          time: routesHistory.stop.fixTime,
          positionId: routesHistory.stop.id,
          type: 'end',
          information: ``,
          coordinates: getPosCoordinates(routesHistory.stop.id),
        };
        buff.push(stop);
      }

      buff.sort((a, b) => {
        return a.positionId - b.positionId;
      });
      setEventsHistory(buff);
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [routesHistory]);

  const getPosCoordinates = (id) => {
    if (routesHistory) {
      const i = getIndex(id, routesHistory.positions, 'id');
      return routesHistory.positions[i];
    }
  };

  const checkValid = (id) => {
    if (routesHistory) {
      const i = getIndex(id, routesHistory.positions, 'id');
      if (routesHistory.positions[i].valid) {
        return true;
      }
    }
    return false;
  };

  useEffect(() => {
    if (srFilter) {
      if (srFilter.deviceId === data.id) {
        setLoading(true);
        setEventsHistory([]);
        // fetchRoutesHistory();
        setFiltered(true);
      }
    } else {
      setFiltered(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [srFilter]);

  const isVisible = (id) => {
    const sa = JSON.parse(localStorage.getItem('selected-assets'));
    const i = getIndex('device-' + id, sa, 'id');
    return i > -1;
  };

  const { show } = useContextMenu({
    id: MENU_ID,
  });

  const handleItemClick = ({ event, props }) => {
    switch (event.currentTarget.id) {
      case 'history_last_hour':
        dispatch(followDevice(null));
        dispatch(
          showRoutesFilter(
            getHistoryFilter(event.currentTarget.id, props.deviceId)
          )
        );
        break;
      case 'history_today':
        dispatch(followDevice(null));
        dispatch(
          showRoutesFilter(
            getHistoryFilter(event.currentTarget.id, props.deviceId)
          )
        );
        break;
      case 'history_yesterday':
        dispatch(followDevice(null));
        dispatch(
          showRoutesFilter(
            getHistoryFilter(event.currentTarget.id, props.deviceId)
          )
        );
        break;
      case 'history_before_2_days':
        dispatch(followDevice(null));
        dispatch(
          showRoutesFilter(
            getHistoryFilter(event.currentTarget.id, props.deviceId)
          )
        );
        break;
      case 'history_before_3_days':
        dispatch(followDevice(null));
        dispatch(
          showRoutesFilter(
            getHistoryFilter(event.currentTarget.id, props.deviceId)
          )
        );
        break;
      case 'history_this_week':
        dispatch(followDevice(null));
        dispatch(
          showRoutesFilter(
            getHistoryFilter(event.currentTarget.id, props.deviceId)
          )
        );
        break;
      case 'history_last_week':
        dispatch(followDevice(null));
        dispatch(
          showRoutesFilter(
            getHistoryFilter(event.currentTarget.id, props.deviceId)
          )
        );
        break;
      case 'history_this_month':
        dispatch(followDevice(null));
        dispatch(
          showRoutesFilter(
            getHistoryFilter(event.currentTarget.id, props.deviceId)
          )
        );
        break;
      case 'history_last_month':
        dispatch(followDevice(null));
        dispatch(
          showRoutesFilter(
            getHistoryFilter(event.currentTarget.id, props.deviceId)
          )
        );
        break;
      case 'history_custom':
        dispatch(followDevice(null));
        dispatch(
          showRoutesFilter(
            getHistoryFilter(event.currentTarget.id, props.deviceId)
          )
        );
        break;
      case 'follow_asset':
        dispatch(followDevice(props.deviceId));
        break;
      case 'show_position':
        if (positions) {
          const pos = _.find(positions, { deviceId: props.deviceId });
          if (pos) {
            window.open(
              `http://www.google.com/maps/place/${pos.latitude},${pos.longitude}`,
              '_blank'
            );
          }
        }
        break;
      case 'share_position':
        console.log('Clicked Share Position');
        setModalSharePositionOpen(true);
        setPostitionToShareDetails(props.deviceId);
        break;
      case 'send_command':
        break;
      case 'edit_asset':
        setModalEditAssetOpen(true);
        setAssetToEdit(props.deviceId);
        break;
      default:
        break;
    }
  };

  const displayMenu = (e, d) => {
    // put whatever custom logic you need
    // you can even decide to not display the Menu
    show(e, { props: { id: Number(e.currentTarget.id), deviceId: d } });
  };

  return (
    <>
      {group ? (
        <tr className='no-border'>
          <td
            className='no-border gcheck text-center pt-1 pb-1'
            onClick={handleChangeSelectAll}
          >
            <div className='custom-control custom-checkbox pl-1 align-self-center'>
              <CustomInput
                type='checkbox'
                className='asset-check'
                id={'group ' + data.id}
                onChange={() => {}}
                checked={groupChecked}
                label={
                  <span
                    className={`custom-control-label ${
                      indeterminate ? 'indeterminate' : ''
                    }`}
                  />
                }
              />
            </div>
          </td>
          <td className='no-border bleft pt-1 pb-1 pr-2' colSpan={2}>
            <span
              className={`group-control ${expand ? 'minus' : ''}`}
              onClick={handleExpand}
            >
              {expand ? '-' : '+'}
            </span>
            <div className='group-name'>
              <span>{data.name}</span>
              <Badge pill>
                {data.assets.length > 0 ? data.assets.length : 0}
              </Badge>
            </div>
          </td>
        </tr>
      ) : (
        <tr className={`no-border ${!expand ? 'd-none' : ''}`}>
          <td className='no-border text-center pt-1 pb-1' onClick={onCheckItem}>
            <div className='custom-control custom-checkbox pl-1 align-self-center'>
              <CustomInput
                className='asset-check'
                type='checkbox'
                id={'asset ' + device.id}
                checked={isSelect}
                onChange={() => {}}
              />
            </div>
          </td>
          <td className='no-border bleft p-1' colSpan={2}>
            <span
              id={device.id}
              onClick={(e) => displayMenu(e, device.id)}
              className='asset-control'
            >
              <i className='simple-icon-options-vertical' />
            </span>
            <Menu id={MENU_ID} theme={theme.dark} animation={animation.scale}>
              <Item id='follow_asset' onClick={handleItemClick}>
                <>
                  <i className='iconsminds-footprint-2 px-2' />
                  <span>Follow</span>
                </>
              </Item>
              <Item id='show_position' onClick={handleItemClick}>
                <>
                  <i className='iconsminds-location-2 px-2' />
                  <span>Show Position</span>
                </>
              </Item>
              <Item id='share_position' onClick={handleItemClick}>
                <>
                  <i className='iconsminds-sharethis px-2' />
                  <span>Share Position</span>
                </>
              </Item>
              <Item id='send_command' onClick={handleItemClick}>
                <>
                  <i className='iconsminds-redirect px-2' />
                  <span>Send Command</span>
                </>
              </Item>
              <Item id='edit_asset' onClick={handleItemClick}>
                <>
                  <i className='iconsminds-pen-2 px-2' />
                  <span>Edit</span>
                </>
              </Item>
              <Submenu
                label={
                  <>
                    <i className='iconsminds-24-hour px-2' />
                    <span>Show History</span>
                  </>
                }
                arrow={<CustomArrow />}
              >
                <Item id='history_last_hour' onClick={handleItemClick}>
                  <span className='px-2'>Last Hour</span>
                </Item>
                <Item id='history_today' onClick={handleItemClick}>
                  <span className='px-2'>Today</span>
                </Item>
                <Item id='history_yesterday' onClick={handleItemClick}>
                  <span className='px-2'>Yesterday</span>
                </Item>
                <Item id='history_before_2_days' onClick={handleItemClick}>
                  <span className='px-2'>Before 2 Days</span>
                </Item>
                <Item id='history_before_3_days' onClick={handleItemClick}>
                  <span className='px-2'>Before 3 Days</span>
                </Item>
                <Item id='history_this_week' onClick={handleItemClick}>
                  <span className='px-2'>This Week</span>
                </Item>
                <Item id='history_last_week' onClick={handleItemClick}>
                  <span className='px-2'>Last Week</span>
                </Item>
                <Item id='history_this_month' onClick={handleItemClick}>
                  <span className='px-2'>This Month</span>
                </Item>
                <Item id='history_last_month' onClick={handleItemClick}>
                  <span className='px-2'>Last Month</span>
                </Item>
                <Item id='history_custom' onClick={handleItemClick}>
                  <span className='px-2'>Custom</span>
                </Item>
              </Submenu>
            </Menu>
            <div className='asset-card'>
              <Col xs='18'>
                <Card
                  className='device-card mb-0'
                  onClick={() => {
                    if (isVisible(device.id)) {
                      dispatch(selectDevice(device.id));
                      if (followed && followed !== device.id) {
                        dispatch(selectDevice(null));
                        dispatch(followDevice(null));
                      }
                    }
                  }}
                >
                  <CardBody className='device-card-body pt-1 pb-1 pl-2 pr-2'>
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
                            GetMotionStatus(
                              position.attributes.motion,
                              device.status
                            ) === 'moving'
                              ? 'moving'
                              : 'static'
                          }`}
                        >
                          {GetMotionStatus(
                            position.attributes.motion,
                            device.status
                          ) + ' '}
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
            </div>
          </td>
        </tr>
      )}
      <EditAssetModal
        toggleModal={() => setModalEditAssetOpen(!modalEditAssetOpen)}
        modalOpen={modalEditAssetOpen}
        asset={assetToEdit}
      />
      <RoutesHistoryModal
        toggleModal={() => setModalRoutesHistoryOpen(!modalRoutesHistoryOpen)}
        modalOpen={filtered}
        filter={srFilter}
        devices={devices}
        events={eventsHistory}
        loading={loading}
        positions={routesHistory}
        summary={summary}
      />
      <ShareAssetPosition
        toggleModal={() => setModalSharePositionOpen(!modalSharePositionOpen)}
        modalOpen={modalSharePositionOpen}
        asset={postitionToShareDetails}
      />
    </>
  );
};

export default AssetRow;
