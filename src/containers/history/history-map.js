/* eslint-disable no-undef */
import React, { useEffect, useState } from 'react';
import { useJsApiLoader, GoogleMap } from '@react-google-maps/api';
import { connect } from 'react-redux';
import _ from 'lodash';
// import $ from 'jquery'; 

// const styles = require('../../components/tracker-map/GoogleMapStyles.json');

const HistoryMap = (props) => {
  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: process.env.REACT_APP_GOOGLE_MAPS_API_KEY,
  });

  // eslint-disable-next-line no-unused-vars
  const [map1, setMap] = useState(/** @type google.maps.Map */ (null));

  // eslint-disable-next-line no-unused-vars
  const [center, setCenter] = useState({
    lat: 0.094496,
    lng: 147.096305,
  });

  // Fit bounds function
  const fitBounds = () => {
    const bounds = new window.google.maps.LatLngBounds();
    if (props.paths && !_.isEmpty(props.paths.positions)) {
      props.paths.positions.map((el) => {
        let marker = new google.maps.Marker({
          position: new google.maps.LatLng(el.latitude, el.longitude),
        });
        bounds.extend(marker.position);
        return el.id;
      });
      if (map1) {
        map1.fitBounds(bounds, 100);
      }
    }
  };

  useEffect(() => {
    if (props.paths && !_.isEmpty(props.paths.positions)) {
      fitBounds();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.paths]);

  useEffect(() => {
    if (map1 && !props.infoToggle && props.curPos) {
      map1.panTo({
        lat: props.curPos.latitude,
        lng: props.curPos.longitude,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.curPos]);

  return isLoaded ? (
    <GoogleMap
      onLoad={(map) => {
        if (!map1) {
          setMap(map);
        }
      }}
      zoom={3}
      center={center}
      mapContainerStyle={{ width: '100%', height: props.pSize }}
      options={{
        disableDefaultUI: true,
        keyboardShortcuts: false,
        // styles: styles,
        mapTypeId: 'hybrid',
      }}
    >
      {props.children}
    </GoogleMap>
  ) : (
    <></>
  );
};

const mapStateToProps = (state) => {
  return {
    data: state,
  };
};

export default connect(mapStateToProps)(HistoryMap);
