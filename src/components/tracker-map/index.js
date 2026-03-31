/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-undef */
import React, { useEffect, useState } from 'react';
import _ from 'lodash';

import {
  useJsApiLoader,
  GoogleMap,
  // TrafficLayer,
} from '@react-google-maps/api';
import { connect, useSelector } from 'react-redux';

import './tracker-map.css';

const styles = require('./GoogleMapStyles.json');

const getIndex = (value, arr, prop) => {
  for (let i = 0; i < arr.length; i += 1) {
    if (arr[i][prop] === value) {
      return i;
    }
  }
  return -1;
};

const TrackerMap = (props) => {
  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: process.env.REACT_APP_GOOGLE_MAPS_API_KEY,
  });
  const [initBnds, setInitBnds] = useState(false);
  const [oldSa, setOldSa] = useState([]);
  const [map1, setMap] = useState(/** @type google.maps.Map */ (null));
  // const mapRef = useRef(null);

  const positions = useSelector((state) =>
    Object.values(state.PositonsReducer.positions)
  );
  const selected = useSelector((state) => state.DevicesReducer.device);

  const follow = useSelector((state) => state.DevicesReducer.follow);

  // eslint-disable-next-line no-unused-vars
  const [center, setCenter] = useState({
    lat: 0.094496,
    lng: 147.096305,
  });

  const isVisible = (id) => {
    const sa = JSON.parse(localStorage.getItem('selected-assets'));
    const i = getIndex('device-' + id, sa, 'id');
    return i > -1;
  };

  // Fit bounds function
  const fitBounds = () => {
    const bounds = new window.google.maps.LatLngBounds();
    positions.map((el) => {
      let marker = new google.maps.Marker({
        position: new google.maps.LatLng(el.latitude, el.longitude),
      });
      //extend the bounds to include each marker's position
      if (isVisible(el.deviceId)) {
        bounds.extend(marker.position);
      }
      return el.id;
    });
    map1.fitBounds(bounds, 200);
  };

  // Fit bounds on mount, and when the markers change
  useEffect(() => {
    if (follow) {
      const position = props.data.PositonsReducer.positions[follow] || null;
      if (position) {
        map1.panTo({
          lat: position.latitude,
          lng: position.longitude,
        });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [positions, follow]);

  useEffect(() => {
    if (selected) {
      const position = props.data.PositonsReducer.positions[selected] || null;
      if (position) {
        map1.panTo({
          lat: position.latitude,
          lng: position.longitude,
        });
      }
    }
  }, [selected]);

  useEffect(() => {
    const interval = setInterval(() => {
      const sa = JSON.parse(localStorage.getItem('selected-assets'));
      if (!_.isEqual(oldSa, sa)) {
        setInitBnds(false);
        if (positions.length && !initBnds) {
          fitBounds();
          setInitBnds(true);
        }
        setOldSa(sa);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [positions]);

  return isLoaded ? (
    <div className='tracker-map'>
      <GoogleMap
        onLoad={(map) => {
          if (!map1) {
            setMap(map);
          }
        }}
        zoom={3}
        center={center}
        mapContainerStyle={{ width: '100vw', height: '100vh' }}
        options={{
          disableDefaultUI: true,
          keyboardShortcuts: false,
          styles: styles,
          // mapTypeId: 'hybrid',
        }}
      >
        {/* <TrafficLayer autoUpdate /> */}
        {props.children}
      </GoogleMap>
    </div>
  ) : (
    <></>
  );
};

const mapStateToProps = (state) => {
  return {
    data: state,
  };
};

export default connect(mapStateToProps)(TrackerMap);
