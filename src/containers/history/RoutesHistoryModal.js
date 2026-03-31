import React, { useEffect, useRef, useState } from 'react';
import { connect, useDispatch, useSelector } from 'react-redux';
import {
  Button,
  Card,
  CardBody,
  Col,
  Container,
  Form,
  FormGroup,
  Label,
  Modal,
  ModalBody,
  ModalHeader,
  Row,
} from 'reactstrap';

import '../../assets/css/modal.css';
import './history-modal.css';

import { showRoutesFilter } from '../../redux/actions/DevicesActions';
import PerfectScrollbar from 'react-perfect-scrollbar';

import Logo from '../../assets/svg/logo.svg';
import { Split } from '@geoffcox/react-splitter';
import HistoryMap from './history-map';
import Select from 'react-select';
import CustomSelectInput from '../../components/common/CustomSelectInput';
import DatePicker from 'react-datepicker';
import { getHistoryFilter, getCustomHistoryFilter } from '../../helpers/history';
import HistoryRow from './history-row';
import _ from 'lodash';

import { SliderTooltip } from '../../components/common/SliderTooltips';
import { InfoWindow, Marker, Polyline } from '@react-google-maps/api';
import moment from 'moment';
import 'moment-duration-format';
import { getEventMarker, GetMarker } from '../../helpers/marker';
import { GetDuration, GetSpeedValue } from '../../helpers/deviceStatuses';
import {
  distanceFromMeters,
  speedFromKnots,
  volumeToLiters,
} from '../../helpers/converter';
import { ShowAddress } from '../../helpers/geocoder';
import HistorySpeedChart from './history-speed-chart';

const filterData = [
  { label: 'Last Hour', value: 'history_last_hour', key: 0 },
  { label: 'Today', value: 'history_today', key: 1 },
  { label: 'Yesterday', value: 'history_yesterday', key: 2 },
  { label: 'Before 2 Days', value: 'history_before_2_days', key: 3 },
  { label: 'Before 3 Days', value: 'history_before_3_days', key: 4 },
  { label: 'This Week', value: 'history_this_week', key: 5 },
  { label: 'Last Week', value: 'history_last_week', key: 6 },
  { label: 'This Month', value: 'history_this_month', key: 7 },
  { label: 'Last Month', value: 'history_last_month', key: 8 },
  { label: 'Custom', value: 'history_custom', key: 9 },
];

// options={speedData}
const speedData = [
  { label: 'Normal', value: 1000, key: 0 },
  { label: 'x2 Speed', value: 500, key: 1 },
  { label: 'x3 Speed', value: 333, key: 2 },
  { label: 'x4 Speed', value: 250, key: 3 },
  { label: 'x5 Speed', value: 200, key: 4 },
  { label: 'x6 Speed', value: 166, key: 5 },
  { label: 'Fastest', value: 10, key: 5 },
];

const PlayIcon = () => (
  <svg
    stroke='#424242'
    fill='#242224'
    strokeWidth='20'
    viewBox='0 0 340 340'
    className='react-jinke-music-player-play-icon'
    height='1.5em'
    width='1.5em'
    xmlns='http://www.w3.org/2000/svg'
  >
    <path
      d='M37.728,328.12c2.266,1.256,4.77,1.88,7.272,1.88c2.763,0,5.522-0.763,7.95-2.28l240-149.999
	c4.386-2.741,7.05-7.548,7.05-12.72c0-5.172-2.664-9.979-7.05-12.72L52.95,2.28c-4.625-2.891-10.453-3.043-15.222-0.4
	C32.959,4.524,30,9.547,30,15v300C30,320.453,32.959,325.476,37.728,328.12z'
    ></path>
  </svg>
);

const PauseIcon = () => (
  <svg
    stroke='#424242'
    fill='#424242'
    strokeWidth='0'
    viewBox='0 0 50 50'
    className='react-jinke-music-player-play-icon'
    height='1.5em'
    width='1.5em'
    xmlns='http://www.w3.org/2000/svg'
  >
    <path
      d='M17.991,40.976c0,3.662-2.969,6.631-6.631,6.631l0,0c-3.662,0-6.631-2.969-6.631-6.631V6.631C4.729,2.969,7.698,0,11.36,0
		l0,0c3.662,0,6.631,2.969,6.631,6.631V40.976z'
    ></path>
    <path
      d='M42.877,40.976c0,3.662-2.969,6.631-6.631,6.631l0,0c-3.662,0-6.631-2.969-6.631-6.631V6.631
		C29.616,2.969,32.585,0,36.246,0l0,0c3.662,0,6.631,2.969,6.631,6.631V40.976z'
    ></path>
  </svg>
);

const StopIcon = () => (
  <svg
    stroke='#424242'
    fill='#242224'
    strokeWidth='20'
    viewBox='0 0 282 282'
    className='react-jinke-music-player-play-icon'
    height='1.5em'
    width='1.5em'
    xmlns='http://www.w3.org/2000/svg'
  >
    <path
      d='M231.677,0H45.665C20.45,0,0,20.442,0,45.657v186.021c0,25.207,20.45,45.652,45.665,45.652h186.012
      c25.223,0,45.653-20.445,45.653-45.652V45.657C277.338,20.434,256.899,0,231.677,0z'
    ></path>
  </svg>
);

const getIndex = (value, arr, prop) => {
  for (let i = 0; i < arr.length; i += 1) {
    if (arr[i][prop] === value) {
      return i;
    }
  }
  return -1;
};

const RoutesHistoryModal = ({
  modalOpen,
  toggleModal,
  filter,
  devices,
  events,
  positions,
  loading,
  summary,
}) => {
  const dispatch = useDispatch();
  const server = useSelector((state) => state.SessionReducer.server);

  const [pSize, setPSize] = useState('100vh');

  const [hdcHeight, setHdcHeight] = useState('100vh');

  const [assetData, setAssetData] = useState([]);

  const [selectedAsset, setSelectedAsset] = useState('');

  const [selectedFilter, setSelectedFilter] = useState('');

  const [fromDateTime, setFromDateTime] = useState(new Date());

  const [toDateTime, setToDateTime] = useState(new Date());

  const [selectedSpeed, setSelectedSpeed] = useState(speedData[0]);

  const [isPlaying, setPlaying] = useState(false);

  const [sliderValue, setSliderValue] = useState(0);

  const [lastPosTime, setLastPosTime] = useState(0);

  const [poss, setPoss] = useState([]);

  const [paths, setPaths] = useState([]);

  const [curPos, setCurPos] = useState(null);

  const [curTripPaths, setCurTripPaths] = useState([]);

  const [lastCheckPoint, setLastCheckPoint] = useState([]);

  const [lastCheckPointIso, setLastCheckPointIso] = useState([]);

  const [tripEvents, setTripEvents] = useState([]);

  const [clickedEventMarker, setClickedEventMarker] = useState(null);

  const [lastPosition, setLastPosition] = useState([]);

  const [lastTripCheckPoint, setLastTripCheckPoint] = useState(null);

  const [infoWindowToggle, setInfoWindowToggle] = useState(true);

  const [chartData, setChartData] = useState([]);

  const [eventsData, setEventsData] = useState([]);

  const [positionsData, setPositionsData] = useState([]);

  const [summaryData, setSummaryData] = useState([]);

  const [filterSet, setFilterSet] = useState(null);

  const [changeFilter, setChangeFilter] = useState(false);

  const ps = useRef();

  const createFeature = (pos) => {
    // console.log(deviceId)
    // http://www.google.com/maps/place/lat,lng
    const i = getIndex(pos.deviceId, devices, 'id');
    const device = devices[i];
    return {
      positionId: pos.id,
      deviceId: device.id,
      name: device.name,
      category: device.category || 'default',
      status: 'online',
      time: moment(device.lastUpdate).format('lll'),
      motion: pos.attributes.motion,
      bearing: pos.course,
      latitude: pos.latitude,
      longitude: pos.longitude,
      coordinates: { lat: pos.latitude, lon: pos.longitude },
      gmaps: `http://www.google.com/maps/place/${pos.latitude},${pos.longitude}`,
      position: `${pos.latitude.toFixed(6)}${'\u00b0'}, ${pos.longitude.toFixed(
        6
      )}${'\u00b0'}`,
      address: pos.address,
      // color: deviceColor(device),
    };
  };

  const sleep = ms => new Promise(
    resolve => setTimeout(resolve, ms)
  );

  useEffect(() => {
    if (clickedEventMarker) {
      setSliderValue(new Date(clickedEventMarker.time).getTime());
    }
  }, [clickedEventMarker]);

  useEffect(() => {
    if (lastCheckPointIso) {
      const i = getIndex(
        lastCheckPointIso[lastCheckPointIso.length - 1],
        eventsData,
        'time'
      );
      if (i !== -1 && eventsData[i].type === 'trip-start') {
        setLastTripCheckPoint(eventsData[i]);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lastCheckPointIso]);

  useEffect(() => {
    if (eventsData) {
      const tevents = _.filter(eventsData, (o) => {
        if (o.type === 'trip-start') {
          return o;
        }
      });
      setTripEvents(tevents);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [eventsData]);

  useEffect(() => {
    if (events) {
      setEventsData(events)}
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [events]);

  useEffect(() => {
    if (
      curPos &&
      !_.isEmpty(tripEvents) &&
      positionsData &&
      !_.isEmpty(positionsData.positions)
    ) {
      let reset = true;
      tripEvents.forEach((t) => {
        if (
          curPos.id >= t.data.startPositionId &&
          curPos.id <= t.data.endPositionId
        ) {
          reset = false;
          const f = _.find(
            curTripPaths,
            (o) => o.lat === curPos.latitude && o.lng === curPos.longitude
          );
          if (f) {
            const poss = _.filter(positionsData.positions, (o) => {
              if (
                o.id >= t.data.startPositionId &&
                o.id <= t.data.endPositionId
              ) {
                return o;
              }
            });
            let p = [];
            poss.forEach((pos) => {
              p.push({ lat: pos.latitude, lng: pos.longitude });
            });
            setCurTripPaths(p);
          } else {
            const poss = _.filter(positionsData.positions, (o) => {
              if (
                o.id >= t.data.startPositionId &&
                o.id <= t.data.endPositionId
              ) {
                return o;
              }
            });
            let p = [];
            poss.forEach((pos) => {
              p.push({ lat: pos.latitude, lng: pos.longitude });
            });
            setLastTripCheckPoint(t);
            setCurTripPaths(p);
          }
        }
        if (reset) {
          setCurTripPaths([]);
        }
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [curPos]);

  useEffect(() => {
    if (filterSet && assetData) {
      let a = assetData.find((x) => x.value === filterSet.deviceId);
      setSelectedAsset(a);
      let t = filterData.find((x) => x.value === filterSet.filterType);
      setSelectedFilter(t);
    }
    if (filterSet) {
      setFilterSet(filterSet);
      setFromDateTime(filterSet.from);
      setToDateTime(filterSet.to);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterSet]);

  useEffect(() => {
    if (filter) {
      setFilterSet(filter)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter]);


  useEffect(() => {
    if (positionsData && !_.isEmpty(positionsData.positions)) {
      let ps = [];
      let p = [];
      positionsData.positions.forEach((pos) => {
        if (pos.valid) {
          const spd = parseFloat(GetSpeedValue(pos.speed));
          const alt = pos.altitude;
          const fll = 0; // for fuel level
          const alm = pos.attributes.hasOwnProperty('alarm')
            ? pos.attributes.alarm
            : null;
          const ign = pos.attributes.ignition;
          const mtn = pos.attributes.motion;
          ps.push({
            id: pos.id,
            fixTime: new Date(pos.fixTime).getTime(),
            ftDateTime: moment(pos.fixTime).toDate(),
            speed: spd,
            altitude: alt,
            fuel: fll,
            alarm: alm,
            ignition: ign,
            motion: mtn,
          });
          p.push({ lat: pos.latitude, lng: pos.longitude });
        }
      });
      setPoss(ps);
      setPaths(p);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [positionsData]);

  useEffect(() => {
    if (positions) {
      setPositionsData(positions)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [positions]);

  useEffect(() => {
    if (summary) {
      setSummaryData(summary)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [summary]);

  useEffect(() => {
    setAssetData([]);
    let s = [];
    devices.forEach((device) => {
      s.push({ label: device.name, value: device.id, key: device.id });
    });
    setAssetData(s);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    let uFilterSet = {...filterSet};
    // update the desired property
    uFilterSet.deviceId = selectedAsset?.value;
    // set the state with the updated object
    setFilterSet(uFilterSet);
    setChangeFilter(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedAsset])

  const onChangeFilterHandler = (f) => {
    setSelectedFilter(f);
    let fltr;
    switch (f.value) {
      case 'history_last_hour':
        fltr = getHistoryFilter(f.value, selectedAsset.value);
        break;
      case 'history_today':
        fltr = getHistoryFilter(f.value, selectedAsset.value);
        break;
      case 'history_yesterday':
        fltr = getHistoryFilter(f.value, selectedAsset.value);
        break;
      case 'history_before_2_days':
        fltr = getHistoryFilter(f.value, selectedAsset.value);
        break;
      case 'history_before_3_days':
        fltr = getHistoryFilter(f.value, selectedAsset.value);
        break;
      case 'history_this_week':
        fltr = getHistoryFilter(f.value, selectedAsset.value);
        break;
      case 'history_last_week':
        fltr = getHistoryFilter(f.value, selectedAsset.value);
        break;
      case 'history_this_month':
        fltr = getHistoryFilter(f.value, selectedAsset.value);
        break;
      case 'history_last_month':
        fltr = getHistoryFilter(f.value, selectedAsset.value);
        break;
      case 'history_custom':
        fltr = getCustomHistoryFilter(f.value, selectedAsset.value, fromDateTime, toDateTime);
        break;
      default:
        break;
    }
    if (fltr) {
      setFilterSet(fltr);
      setFromDateTime(fltr.from);
      setToDateTime(fltr.to);
      setChangeFilter(true);
    }
  };

  const onChangeFromDateHandler = (v) => {
    let fltr;
    if (fromDateTime !== v) {
      setSelectedFilter(filterData[9]);
      setFromDateTime(v);
      fltr = getCustomHistoryFilter('history_custom', selectedAsset.value, v, toDateTime);
    if (fltr) {
      setFilterSet(fltr);
      setChangeFilter(true);
    }
  }
};

  const onChangeToDateHandler = (v) => {
    let fltr;
    if (toDateTime !== v) {
      setSelectedFilter(filterData[9]);
      setToDateTime(v);
    fltr = getCustomHistoryFilter('history_custom', selectedAsset.value, fromDateTime, v);
    if (fltr) {
      setFilterSet(fltr);
      setChangeFilter(true);
    }
  }
};

  const onClickedHandler = (e) => {
    const t = new Date(e.time).getTime();
    setSliderValue(t);
  };

  const onClickClearHander = async () => {
    stopTimer();
    await sleep(100);
    setEventsData([]);
    await sleep(100);
    setPositionsData([]);
    await sleep(100);
    setPoss([]);
    await sleep(100);
    setPaths([]);
    await sleep(100);
    setCurPos(null);
    await sleep(100);
    setCurTripPaths([]);
    await sleep(100);
    setLastCheckPoint([]);
    await sleep(100);
    setChartData([]);
    await sleep(100);
    setSummaryData([]);
    await sleep(100);
    setFromDateTime(null);
    setToDateTime(null);
  };

  const onClickShowHander = async () => {
    if (changeFilter) {
      stopTimer();
      await sleep(100);
      setEventsData([]);
      await sleep(100);
      setPositionsData([]);
      await sleep(100);
      setPoss([]);
      await sleep(100);
      setPaths([]);
      await sleep(100);
      setCurPos(null);
      await sleep(100);
      setCurTripPaths([]);
      await sleep(100);
      setLastCheckPoint([]);
      await sleep(100);
      setChartData([]);
      await sleep(100);
      setSummaryData([]);
      await sleep(100);
      dispatch(showRoutesFilter(filterSet))
      await sleep(100);
      setChangeFilter(false);
    }
  };

  const hdcRef = useRef(null);

  const onMeasuredSizesChanged = (sizes) => {
    setPSize(sizes.primary);
  };

  useEffect(() => {
    setHdcHeight(hdcRef.current?.clientHeight);
  }, [hdcRef.current?.clientHeight]);

  useEffect(() => {
    if (positionsData && !_.isEmpty(positionsData.positions)) {
      const valUtc = moment(sliderValue).toISOString(true);
      if (!_.isEmpty(poss)) {
        const valNum = new Date(valUtc).getTime();
        const filter = poss.filter((o) => o.fixTime <= valNum);
        if (!_.isEmpty(filter)) {
          const c = filter[filter.length - 1];
          const f = poss.filter((o) => o.fixTime === c.fixTime);
          if (f.length > 1) {
            const c = filter[filter.length - f.length];
            const i = getIndex(c.id, positionsData.positions, 'id');
            setCurPos(positionsData.positions[i]);
          } else {
            const i = getIndex(c.id, positionsData.positions, 'id');
            setCurPos(positionsData.positions[i]);
          }
          setChartData(filter);
        }
      }
    }

    if (isPlaying && sliderValue === lastPosTime) {
      pauseTimer();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sliderValue, poss]);

  useEffect(() => {
    if (curPos && !_.isEmpty(eventsData)) {
      const i = getIndex(curPos.fixTime, eventsData, 'time');
      if (i !== -1) {
        setLastCheckPoint((last) => [
          ...last,
          moment(eventsData[i].time).format('lll'),
        ]);
        setLastCheckPointIso((last) => [...last, eventsData[i].time]);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [curPos, eventsData]);

  useEffect(() => {
    if (curPos && positionsData && !_.isEmpty(positionsData.positions)) {
      const i = getIndex(curPos.fixTime, positionsData.positions, 'fixTime');
      // console.log('==>', i)
      i !== -1 &&
        setLastPosition((last) => [
          ...last,
          moment(positionsData.positions[i].fixTime).format(
            'YYYY-MM-DD hh:mm:ss a'
          ),
        ]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [curPos, positionsData]);

  useEffect(() => {
    if (lastPosition && ps.current) {
      const curr = ps.current;
      const valUtc = moment(sliderValue).toISOString(true);
      if (!_.isEmpty(poss)) {
        const valNum = new Date(valUtc).getTime();
        const filter = poss.filter((o) => o.fixTime <= valNum);
        if (!_.isEmpty(filter)) {
          const c = filter[filter.length - 1];
          const i = getIndex(c.id, positionsData.positions, 'id');
          if (i > -1) {
            const itemToView = document.getElementById(
              `hpr-${positionsData.positions[i].id}`
            );
            curr.scrollTop = itemToView.offsetTop;
          }
        }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sliderValue, ps.current]);

  const tick = () => {
    setSliderValue((mils) => mils + 1000);
  };

  const startTimer = () => {
    setLastPosTime(
      positionsData
        ? positionsData.stop
          ? new Date(positionsData.start.fixTime).getTime()
          : 0
        : 0
    );
    setPlaying(true);
  };

  const pauseTimer = () => {
    setPlaying(false);
  };

  const stopTimer = () => {
    setPlaying(false);
    setSliderValue(
      positionsData
        ? positionsData.start
          ? new Date(positionsData.start.fixTime).getTime()
          : 0
        : 0
    );
  };

  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(tick, selectedSpeed.value);
    }

    return () => clearInterval(interval);
  }, [isPlaying, selectedSpeed]);

  const options = {
    strokeColor: '#FF3131',
    strokeOpacity: 1,
    strokeWeight: 3,
    fillColor: '#FF3131',
    fillOpacity: 1,
    clickable: false,
    draggable: false,
    editable: false,
    visible: true,
    radius: 30000,
    zIndex: 1,
  };

  const options2 = {
    strokeColor: '#1F51FF',
    strokeOpacity: 1,
    strokeWeight: 3,
    fillColor: '#1F51FF',
    fillOpacity: 1,
    clickable: false,
    draggable: false,
    editable: false,
    visible: true,
    radius: 30000,
    zIndex: 2,
  };

  const showEventMarker = (d) => {
    let r = (
      <Marker
        key={d?.coordinates?.id}
        position={{
          lat: d?.coordinates?.latitude,
          lng: d?.coordinates?.longitude,
        }}
        icon={getEventMarker(d.type)}
        zIndex={2}
        onClick={() => setClickedEventMarker(d)}
      />
    );
    if (d.type === 'trip-end') {
      return '';
    } else if (d.information === 'idling') {
      return '';
    } else if (d.information === 'unplugged') {
      return '';
    }
    return r;
  };

  return (
    <Modal
      isOpen={modalOpen}
      toggle={toggleModal}
      wrapClassName='history-modal-right'
      backdrop='static'
    >
      <ModalHeader
        className='history'
        toggle={() => {
          dispatch(showRoutesFilter(null));
          setSliderValue(0);
          setPoss([]);
          setPaths([]);
          setCurPos(null);
          setCurTripPaths([]);
          setLastCheckPoint([]);
          setChartData([]);
          setPlaying(false);
        }}
      >
        {/* {`Routes History ${filter && filter.deviceId}`} */}
        <div className='history-modal-header-nav__container'>
          <img src={Logo} alt='Logo' />
        </div>
      </ModalHeader>
      <ModalBody className='history'>
        {/* <Label className='mt-4'>Name</Label> */}
        <Container fluid='lg'>
          <Row xs={3}>
            <Col className='history-left'>
              <div className='history-sidebar'>
                <Card className='history'>
                  <CardBody className='history'>
                    {/* <CardTitle>History</CardTitle> */}
                    <Form>
                      <FormGroup className='mb-2' row>
                        <Label
                          className='history-form-label'
                          size='sm'
                          for='assetSelect'
                          sm={2}
                        >
                          Asset
                        </Label>
                        <Col sm={10}>
                          <Select
                            components={{ Input: CustomSelectInput }}
                            className='react-select'
                            classNamePrefix='react-select'
                            name='form-field-asset'
                            value={selectedAsset}
                            onChange={setSelectedAsset}
                            options={assetData}
                          />
                        </Col>
                      </FormGroup>
                      <FormGroup className='mb-2' row>
                        <Label
                          className='history-form-label'
                          size='sm'
                          for='filterSelect'
                          sm={2}
                        >
                          Filter
                        </Label>
                        <Col sm={10}>
                          <Select
                            components={{ Input: CustomSelectInput }}
                            className='react-select'
                            classNamePrefix='react-select'
                            name='form-field-asset'
                            value={selectedFilter}
                            onChange={(v) => onChangeFilterHandler(v)}
                            options={filterData}
                          />
                        </Col>
                      </FormGroup>
                      <FormGroup className='mb-2' row>
                        <Label
                          className='history-form-label'
                          size='sm'
                          for='fromDatetime'
                          sm={2}
                        >
                          From
                        </Label>
                        <Col className='pr-0' sm={5}>
                          <DatePicker
                            selected={fromDateTime}
                            onChange={(date) => onChangeFromDateHandler(date)}
                            placeholderText='From Date'
                            timeIntervals={15}
                            dateFormat='MM/dd/yyyy'
                          />
                        </Col>
                        <Col className='pl-1' sm={5}>
                          <DatePicker
                            selected={fromDateTime}
                            onChange={(date) => onChangeFromDateHandler(date)}
                            showTimeSelect
                            showTimeSelectOnly
                            timeFormat='HH:mm'
                            placeholderText='From Time'
                            timeIntervals={15}
                            dateFormat='HH:mm'
                          />
                        </Col>
                      </FormGroup>
                      <FormGroup className='mb-2' row>
                        <Label
                          className='history-form-label'
                          size='sm'
                          for='assetSelect'
                          sm={2}
                        >
                          To
                        </Label>
                        <Col className='pr-0' sm={5}>
                          <DatePicker
                            selected={toDateTime}
                            onChange={(date) => onChangeToDateHandler(date)}
                            placeholderText='From Date'
                            timeIntervals={15}
                            dateFormat='MM/dd/yyyy'
                          />
                        </Col>
                        <Col className='pl-1' sm={5}>
                          <DatePicker
                            selected={toDateTime}
                            onChange={(date) => onChangeToDateHandler(date)}
                            showTimeSelect
                            showTimeSelectOnly
                            timeFormat='HH:mm'
                            placeholderText='To Time'
                            timeIntervals={15}
                            dateFormat='HH:mm'
                          />
                        </Col>
                      </FormGroup>
                      <FormGroup className='mb-2' row>
                        <Col sm={2}></Col>
                        <Col className='pr-0' sm={5}>
                          <Button className='history-button' color='dark' onClick={() => onClickShowHander()}>
                            Show
                          </Button>
                        </Col>
                        <Col className='pl-1' sm={5}>
                          <Button className='history-button' color='dark' onClick={() => onClickClearHander()}>
                            Clear
                          </Button>
                        </Col>
                      </FormGroup>
                    </Form>
                  </CardBody>
                </Card>
                <div className='history-details-container text-small'>
                  <div className='history-detail-header'>
                    <div className='history-head-icon'>{` `}</div>
                    <div className='history-head-time text-center'>Time</div>
                    <div className='history-head-info pl-1'>Information</div>
                  </div>
                </div>
                <div
                  className={`history-events-list loading ${
                    loading ? '' : 'd-none'
                  }`}
                ></div>
                <div
                  className={`history-events-list-perfect-container ${
                    loading ? 'd-none' : ''
                  }`}
                >
                  <PerfectScrollbar
                    className='history-events-table-scroll'
                    options={{ suppressScrollX: true, wheelPropagation: false }}
                  >
                    {eventsData.length > 0 ? (
                      <table>
                        <tbody className='history-table-body'>
                          {eventsData.map((item) => {
                            return (
                              <HistoryRow
                                key={item.positionId + item.type}
                                data={item}
                                onClick={(e) => onClickedHandler(e)}
                                isCurrent={
                                  lastCheckPoint &&
                                  lastCheckPoint[lastCheckPoint.length - 1] ===
                                    moment(item.time).format('lll')
                                }
                              />
                            );
                          })}
                        </tbody>
                      </table>
                    ) : (
                      <>
                        <div className='text-center text-small pt-3'>
                          No results
                        </div>
                      </>
                    )}
                  </PerfectScrollbar>
                </div>
              </div>
            </Col>

            <Col className='history-main'>
              <Split
                onMeasuredSizesChanged={onMeasuredSizesChanged}
                horizontal
                initialPrimarySize='60%'
                minSecondarySize='40%'
              >
                <div className='history-map-container'>
                  <HistoryMap
                    server={server}
                    isMarkerShown={false}
                    pSize={`${pSize}px`}
                    paths={positionsData}
                    curPos={curPos}
                    infoToggle={infoWindowToggle}
                  >
                    {curPos ? (
                      <Marker
                        position={{
                          lat: createFeature(curPos).latitude,
                          lng: createFeature(curPos).longitude,
                        }}
                        icon={GetMarker(createFeature(curPos))}
                        label={{
                          className: `history-map-marker-label ${
                            infoWindowToggle
                              ? 'd-none'
                              : curPos.attributes.hasOwnProperty('alarm')
                              ? 'alarm'
                              : ''
                          }`,
                          // 32.00 kph | 3° | 1169 m
                          text: `${GetSpeedValue(curPos.speed)} | ${
                            curPos.course
                          }${'\u00b0'} | ${curPos.altitude} m`,
                          color: 'white',
                          fontSize: '12px',
                        }}
                        onClick={() => setInfoWindowToggle(!infoWindowToggle)}
                        zIndex={99}
                      />
                    ) : (
                      ''
                    )}
                    {curPos && infoWindowToggle ? (
                      <InfoWindow
                        position={{
                          lat: createFeature(curPos).latitude,
                          lng: createFeature(curPos).longitude,
                        }}
                        onCloseClick={() =>
                          setInfoWindowToggle(!infoWindowToggle)
                        }
                        // eslint-disable-next-line no-undef
                        options={{ pixelOffset: new google.maps.Size(-3, -20) }}
                      >
                        <>
                          <div
                            className={`if-device-name ${
                              curPos.attributes.hasOwnProperty('alarm')
                                ? 'alarm'
                                : ''
                            }`}
                          >{`${GetSpeedValue(curPos.speed)} | ${
                            curPos.course
                          }${'\u00b0'} | ${curPos.altitude} m`}</div>
                          <div>
                            <table className='table table-sm table-borderless'>
                              <tbody>
                                <tr>
                                  <td className='info-win-caption'>
                                    <span className='text-small text-white'>
                                      Position:
                                    </span>
                                  </td>
                                  <td>
                                    <span className='text-small text-white'>
                                      <a
                                        className='text-white'
                                        href={`http://www.google.com/maps/place/${curPos.latitude},${curPos.longitude}`}
                                        target='_blank'
                                        rel='noopener noreferrer'
                                      >
                                        {`${curPos.latitude.toFixed(
                                          6
                                        )}${'\u00b0'}, ${curPos.longitude.toFixed(
                                          6
                                        )}${'\u00b0'}`}
                                      </a>
                                    </span>
                                  </td>
                                </tr>
                                <tr>
                                  <td className='info-win-caption'>
                                    <span className='text-small text-white'>
                                      Address:
                                    </span>
                                  </td>
                                  <td>
                                    <span className='text-small text-white'>
                                      {curPos.address ? (
                                        <span className='text-small text-white'>
                                          {curPos.address}
                                        </span>
                                      ) : (
                                        <span
                                          className='text-small text-white show-address'
                                          onClick={() => {
                                            const address = ShowAddress({
                                              lat: curPos.latitude,
                                              lon: curPos.longitude,
                                            });
                                            address.then((res) => {
                                              let copy = curPos;
                                              curPos.address = res;
                                              setCurPos({
                                                ...curPos,
                                                copy,
                                              });
                                            });
                                          }}
                                        >
                                          Show Address
                                        </span>
                                      )}
                                    </span>
                                  </td>
                                </tr>
                                <tr>
                                  <td className='info-win-caption'>
                                    <span className='text-small text-white'>
                                      Time:
                                    </span>
                                  </td>
                                  <td>
                                    <span className='text-small text-white'>
                                      {moment(curPos.fixTime).format('lll')}
                                    </span>
                                  </td>
                                </tr>
                                <tr>
                                  <td className='info-win-caption'>
                                    <span className='text-small text-white'>
                                      Odometer:
                                    </span>
                                  </td>
                                  <td>
                                    <span className='text-small text-white'>
                                      {curPos.attributes.odometer.toFixed(2)}
                                    </span>
                                  </td>
                                </tr>
                                <tr>
                                  <td className='info-win-caption'>
                                    <span className='text-small text-white'>
                                      Eng. Hrs:
                                    </span>
                                  </td>
                                  <td>
                                    <span className='text-small text-white'>
                                      {moment
                                        .duration(
                                          curPos.attributes.hours,
                                          'milliseconds'
                                        )
                                        .format('h [hrs]')}
                                    </span>
                                  </td>
                                </tr>
                                <tr>
                                  <td className='info-win-caption'>
                                    <span className='text-small text-white'>
                                      Fuel Lvl:
                                    </span>
                                  </td>
                                  <td>
                                    <span className='text-small text-white'>
                                      0 L
                                    </span>
                                  </td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </>
                      </InfoWindow>
                    ) : (
                      ''
                    )}
                    {!_.isEmpty(eventsData)
                      ? eventsData.map((d) => {
                          return showEventMarker(d);
                        })
                      : ''}
                    <Polyline path={curTripPaths} options={options2} />
                    <Polyline path={paths} options={options} />
                  </HistoryMap>
                  {/* Position Information */}
                </div>
                <div>
                  <div
                    ref={hdcRef}
                    className='history-data-container'
                    style={{ height: `calc(100vh - ${pSize}px)` }}
                  >
                    {/* Playback Control */}
                    <Container fluid='sm' className='history-playback'>
                      <Row>
                        <Col className='history-playback-speed-selector pr-0'>
                          <Select
                            components={{ Input: CustomSelectInput }}
                            className='react-select'
                            classNamePrefix='react-select'
                            name='form-field-speed'
                            value={selectedSpeed}
                            onChange={setSelectedSpeed}
                            options={speedData}
                          />
                        </Col>
                        <Col className='history-playback-controls pl-2'>
                          <span
                            className='pt-1'
                            title={
                              isPlaying ? `Click to pause` : `Click to play`
                            }
                            onClick={() =>
                              !isPlaying ? startTimer() : pauseTimer()
                            }
                          >
                            {isPlaying ? <PauseIcon /> : <PlayIcon />}
                          </span>
                          <span
                            className='pt-1'
                            title='Click to stop'
                            onClick={() => stopTimer()}
                          >
                            <StopIcon />
                          </span>
                        </Col>
                        <Col className='history-playback-controls-slider'>
                          {positionsData ? (
                            <SliderTooltip
                              min={
                                positionsData.start
                                  ? new Date(positionsData.start.fixTime).getTime()
                                  : 0
                              }
                              max={
                                positionsData.stop
                                  ? new Date(positionsData.stop.fixTime).getTime()
                                  : 0
                              }
                              defaultValue={
                                positionsData.start
                                  ? new Date(positionsData.start.fixTime).getTime()
                                  : 0
                              }
                              step={1000}
                              onChange={(newValue) => setSliderValue(newValue)}
                              value={sliderValue}
                            />
                          ) : (
                            <SliderTooltip
                              min={0}
                              max={0}
                              defaultValue={0}
                              step={1000}
                            />
                          )}
                        </Col>
                      </Row>
                    </Container>
                    <Container
                      fluid='sm'
                      className='history-playback-Tabs-Container'
                      style={{ height: `${hdcHeight - 150}px` }}
                    >
                      <HistorySpeedChart
                        data={chartData}
                        slider={sliderValue}
                      />
                    </Container>
                  </div>
                </div>
              </Split>
            </Col>
            <Col className='history-right'>
              <div className='history-sidebar'>
                <div className='position-information-container'>
                  <div className='device-name'>
                    {!_.isEmpty(selectedAsset) ? selectedAsset.label : 'None'}
                  </div>
                  <PerfectScrollbar
                    options={{ suppressScrollX: true, wheelPropagation: false }}
                  >
                    {!_.isEmpty(summaryData) ? (
                      <>
                        <div className='text-large pl-1 pt-2'>Summary</div>
                        <table className='table table-sm table-borderless mb-2'>
                          <tbody>
                            <tr>
                              <td className='trip-detail-caption'>
                                <span className='text-small text-white'>
                                  Total Dist.:
                                </span>
                              </td>
                              <td>
                                <span className='text-small text-white'>
                                  {`${distanceFromMeters(
                                    summaryData[0].distance,
                                    'km'
                                  ).toFixed(2)} km`}
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td className='trip-detail-caption'>
                                <span className='text-small text-white'>
                                  Ave. Speed:
                                </span>
                              </td>
                              <td>
                                <span className='text-small text-white'>
                                  {`${speedFromKnots(
                                    summaryData[0].averageSpeed,
                                    'kmh'
                                  ).toFixed(2)} kph`}
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td className='trip-detail-caption'>
                                <span className='text-small text-white'>
                                  Max Speed:
                                </span>
                              </td>
                              <td>
                                <span className='text-small text-white'>
                                  {`${speedFromKnots(
                                    summaryData[0].maxSpeed,
                                    'kmh'
                                  ).toFixed(2)} kph`}
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td className='trip-detail-caption'>
                                <span className='text-small text-white'>
                                  Starting Odo:
                                </span>
                              </td>
                              <td>
                                <span className='text-small text-white'>
                                  {summaryData[0].startOdometer.toFixed(2)}
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td className='trip-detail-caption'>
                                <span className='text-small text-white'>
                                  Ending Odo:
                                </span>
                              </td>
                              <td>
                                <span className='text-small text-white'>
                                  {summaryData[0].endOdometer.toFixed(2)}
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td className='trip-detail-caption'>
                                <span className='text-small text-white'>
                                  Started on:
                                </span>
                              </td>
                              <td>
                                <span className='text-small text-white'>
                                  {moment(summaryData[0].startTime).format('lll')}
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td className='trip-detail-caption'>
                                <span className='text-small text-white'>
                                  Ended on:
                                </span>
                              </td>
                              <td>
                                <span className='text-small text-white'>
                                  {moment(summaryData[0].endTime).format('lll')}
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td className='info-win-caption'>
                                <span className='text-small text-white'>
                                  Eng. Hrs:
                                </span>
                              </td>
                              <td>
                                <span className='text-small text-white'>
                                  {moment
                                    .duration(
                                      summaryData[0].engineHours,
                                      'milliseconds'
                                    )
                                    .format('h [hrs]')}
                                </span>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </>
                    ) : (
                      <>
                        <div className='text-center text-small pt-3'>
                          No Summay Information
                        </div>
                      </>
                    )}
                    {lastTripCheckPoint && !_.isEmpty(curTripPaths) ? (
                      <>
                        <div className='text-large pl-1'>
                          Active Trip Information
                        </div>
                        <table className='table table-sm table-borderless mb-0'>
                          <tbody>
                            <tr>
                              <td className='trip-detail-caption'>
                                <span className='text-small text-white'>
                                  Distance:
                                </span>
                              </td>
                              <td>
                                <span className='text-small text-white'>
                                  {`${distanceFromMeters(
                                    lastTripCheckPoint.data.distance,
                                    'km'
                                  ).toFixed(2)} km`}
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td className='trip-detail-caption'>
                                <span className='text-small text-white'>
                                  Ave. Speed:
                                </span>
                              </td>
                              <td>
                                <span className='text-small text-white'>
                                  {`${speedFromKnots(
                                    lastTripCheckPoint.data.averageSpeed,
                                    'kmh'
                                  ).toFixed(2)} kph`}
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td className='trip-detail-caption'>
                                <span className='text-small text-white'>
                                  Max Speed:
                                </span>
                              </td>
                              <td>
                                <span className='text-small text-white'>
                                  {`${speedFromKnots(
                                    lastTripCheckPoint.data.maxSpeed,
                                    'kmh'
                                  ).toFixed(2)} kph`}
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td className='trip-detail-caption'>
                                <span className='text-small text-white'>
                                  Spent Fuel:
                                </span>
                              </td>
                              <td>
                                <span className='text-small text-white'>
                                  {`${volumeToLiters(
                                    lastTripCheckPoint.data.spentFuel,
                                    'ltr'
                                  ).toFixed(2)} L`}
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td className='trip-detail-caption'>
                                <span className='text-small text-white'>
                                  Starting Odo:
                                </span>
                              </td>
                              <td>
                                <span className='text-small text-white'>
                                  {lastTripCheckPoint.data.startOdometer.toFixed(
                                    2
                                  )}
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td className='trip-detail-caption'>
                                <span className='text-small text-white'>
                                  Ending Odo:
                                </span>
                              </td>
                              <td>
                                <span className='text-small text-white'>
                                  {lastTripCheckPoint.data.endOdometer.toFixed(
                                    2
                                  )}
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td className='trip-detail-caption'>
                                <span className='text-small text-white'>
                                  Started on:
                                </span>
                              </td>
                              <td>
                                <span className='text-small text-white'>
                                  {moment(
                                    lastTripCheckPoint.data.startTime
                                  ).format('lll')}
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td className='trip-detail-caption'>
                                <span className='text-small text-white'>
                                  Ended on:
                                </span>
                              </td>
                              <td>
                                <span className='text-small text-white'>
                                  {moment(
                                    lastTripCheckPoint.data.endTime
                                  ).format('lll')}
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td className='trip-detail-caption'>
                                <span className='text-small text-white'>
                                  Starting Position:
                                </span>
                              </td>
                              <td>
                                <a
                                  className='text-white'
                                  href={`http://www.google.com/maps/place/${lastTripCheckPoint.data.startLat},${lastTripCheckPoint.data.startLon}`}
                                  target='_blank'
                                  rel='noopener noreferrer'
                                >
                                  {`${lastTripCheckPoint.data.startLat.toFixed(
                                    6
                                  )}${'\u00b0'}, ${lastTripCheckPoint.data.startLon.toFixed(
                                    6
                                  )}${'\u00b0'}`}
                                </a>
                              </td>
                            </tr>
                            <tr>
                              <td className='trip-detail-caption'>
                                <span className='text-small text-white'>
                                  Ending Position:
                                </span>
                              </td>
                              <td>
                                <a
                                  className='text-white'
                                  href={`http://www.google.com/maps/place/${lastTripCheckPoint.data.endLat},${lastTripCheckPoint.data.endLon}`}
                                  target='_blank'
                                  rel='noopener noreferrer'
                                >
                                  {`${lastTripCheckPoint.data.endLat.toFixed(
                                    6
                                  )}${'\u00b0'}, ${lastTripCheckPoint.data.endLon.toFixed(
                                    6
                                  )}${'\u00b0'}`}
                                </a>
                              </td>
                            </tr>
                            <tr>
                              <td className='trip-detail-caption'>
                                <span className='text-small text-white'>
                                  Started at:
                                </span>
                              </td>
                              <td>
                                {lastTripCheckPoint.data.startAddress ? (
                                  <span className='text-small text-white'>
                                    {lastTripCheckPoint.data.startAddress}
                                  </span>
                                ) : (
                                  <span
                                    className='text-small text-white show-address'
                                    onClick={() => {
                                      const address = ShowAddress({
                                        lat: lastTripCheckPoint.data.startLat,
                                        lon: lastTripCheckPoint.data.startLon,
                                      });
                                      address.then((res) => {
                                        let copy = lastTripCheckPoint;
                                        copy.data.startAddress = res;
                                        setLastTripCheckPoint({
                                          ...lastTripCheckPoint,
                                          copy,
                                        });
                                      });
                                    }}
                                  >
                                    Show Address
                                  </span>
                                )}
                              </td>
                            </tr>
                            <tr>
                              <td className='trip-detail-caption'>
                                <span className='text-small text-white'>
                                  Ended at:
                                </span>
                              </td>
                              <td>
                                {lastTripCheckPoint.data.endAddress ? (
                                  <span className='text-small text-white'>
                                    {lastTripCheckPoint.data.endAddress}
                                  </span>
                                ) : (
                                  <span
                                    className='text-small text-white show-address'
                                    onClick={() => {
                                      const address = ShowAddress({
                                        lat: lastTripCheckPoint.data.endLat,
                                        lon: lastTripCheckPoint.data.endLon,
                                      });
                                      address.then((res) => {
                                        let copy = lastTripCheckPoint;
                                        copy.data.endAddress = res;
                                        setLastTripCheckPoint({
                                          ...lastTripCheckPoint,
                                          copy,
                                        });
                                      });
                                    }}
                                  >
                                    Show Address
                                  </span>
                                )}
                              </td>
                            </tr>
                            <tr>
                              <td className='trip-detail-caption'>
                                <span className='text-small text-white'>
                                  Duration:
                                </span>
                              </td>
                              <td>
                                <span className='text-small text-white'>
                                  {GetDuration(
                                    lastTripCheckPoint.data.duration
                                  )}
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td className='trip-detail-caption'>
                                <span className='text-small text-white'>
                                  Driver:
                                </span>
                              </td>
                              {lastTripCheckPoint.data.driverUniqueId ? (
                                <td>
                                  <span className='text-small text-white'>
                                    {lastTripCheckPoint.data.driverName}
                                  </span>
                                </td>
                              ) : (
                                <td>
                                  <span className='text-small text-white'>
                                    Unathorized
                                  </span>
                                </td>
                              )}
                            </tr>
                          </tbody>
                        </table>
                      </>
                    ) : (
                      <>
                        <div className='text-center text-small pt-3'>
                          Not on a trip position
                        </div>
                      </>
                    )}
                  </PerfectScrollbar>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </ModalBody>
    </Modal>
  );
};

const mapStateToProps = (state) => {
  return {
    data: state,
  };
};

export default connect(mapStateToProps)(RoutesHistoryModal);
