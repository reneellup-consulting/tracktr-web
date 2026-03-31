import React, { useEffect, useState } from 'react';
import {
  useJsApiLoader,
  GoogleMap,
  TrafficLayer,
} from '@react-google-maps/api';
import { connect, useSelector } from 'react-redux';

const FollowMap = (props) => {
  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: process.env.REACT_APP_GOOGLE_MAPS_API_KEY,
  });

  const [map1, setMap] = useState(/** @type google.maps.Map */ (null));

  const positions = useSelector((state) =>
    Object.values(state.PositonsReducer.positions)
  );

  const follow = useSelector((state) => state.DevicesReducer.follow);

  const center = {
    lat: props.server.latitude,
    lng: props.server.longitude,
  };

  useEffect(() => {
    if (follow) {
      const position = props.data.PositonsReducer.positions[follow] || null;
      if (position) {
        map1?.panTo({
          lat: position.latitude,
          lng: position.longitude,
        });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [positions, follow]);

  return isLoaded ? (
    <GoogleMap
    onLoad={(map) => {
      if (!map1) {
        setMap(map);
      }
    }}
      zoom={16}
      center={center}
      mapContainerStyle={{ width: '100%', height: '100%' }}
      options={{
        disableDefaultUI: true,
        keyboardShortcuts: false,
        mapTypeId: 'hybrid',
      }}
    >
      <TrafficLayer autoUpdate />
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

export default connect(mapStateToProps)(FollowMap);
