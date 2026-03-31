/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-undef */
import React, { useEffect, useRef, useState } from 'react';
// import { Marker } from 'react-google-maps';
import { MarkerClusterer, Marker, OverlayView } from '@react-google-maps/api';
import { connect, useDispatch, useSelector } from 'react-redux';
import { GetMarker } from '../../../helpers/marker';
import moment from 'moment';
import {
  followDevice,
  selectDevice,
} from '../../../redux/actions/DevicesActions';

import './../tracker-map.css';

const getIndex = (value, arr, prop) => {
  for (let i = 0; i < arr.length; i += 1) {
    if (arr[i][prop] === value) {
      return i;
    }
  }
  return -1;
};

const MapViewDefault = (props) => {
  const [pos, setPos] = useState([]);

  const [markerLabels, setMarkerLabels] = useState([]);

  let allDevices = useRef();

  const labelSize = { width: 80 };

  const dispatch = useDispatch();
  const devices = useSelector((state) =>
    Object.values(state.DevicesReducer.devices)
  );
  const positions = useSelector((state) =>
    Object.values(state.PositonsReducer.positions)
  );

  const getPixelPositionOffset = (offsetWidth, offsetHeight, labelAnchor) => {
    return {
      x: -(offsetWidth / 2),
      y: offsetHeight + labelAnchor.y,
    };
  };

  const markerLabelsHandler = (clusterer) => {
    const markerLabelsList = [];
    let allClusters = clusterer.clusters,
      allMarkers;
    allClusters.forEach((cluster, clusterIndex) => {
      allMarkers = cluster.getMarkers();
      allMarkers.forEach((marker, MarkerIndex) => {
        let labelAnchor = { x: labelSize.width / 2, y: -8 };
        if (allMarkers.length < 2) {
          markerLabelsList.push(
            <OverlayView
              key={MarkerIndex + clusterIndex}
              position={marker.position}
              mapPaneName={OverlayView.OVERLAY_MOUSE_TARGET}
              getPixelPositionOffset={(x, y) =>
                getPixelPositionOffset(x, y, labelAnchor)
              }
            >
              <div
                style={{
                  textAlign: 'center',
                  fontSize: '12px',
                  // padding: '5px',
                  background: `rgb(38, 37, 37)`,
                  padding: `3px 5px`,
                  border: '0.05rem solid',
                  borderRadius: '4px',
                  borderColor: '#007bff'
                }}
              >
                {marker.title}
              </div>
            </OverlayView>
          );
        }
      });
    });
    setMarkerLabels(markerLabelsList);
  };

  const createFeature = (position) => {
    const device = allDevices.current[position.deviceId];
    return {
      deviceId: position.deviceId,
      name: device.name,
      category: device.category || 'default',
      status: device.status,
      motion: position.attributes.motion,
      bearing: position.course,
      timestamp: position.timestamp,
    };
  };

  const isVisible = (id) => {
    const sa = JSON.parse(localStorage.getItem('selected-assets'));
    const i = getIndex('device-' + id, sa, 'id');
    return i > -1;
  };

  useEffect(() => {
    allDevices.current = props.data.DevicesReducer.devices;
  }, [devices, positions]);

  useEffect(() => {
    const interval = setInterval(() => {
      let realPositions = [...positions];
      let newPositions = [];
      realPositions.forEach((pos) =>
        newPositions.push({ ...pos, timestamp: moment().unix() })
      );
      realPositions = Array.from(new Set(newPositions));
      setPos(realPositions);
    }, 1000);
    return () => clearInterval(interval);
  }, [devices]);

  return (
    <>
      <MarkerClusterer
        onClusteringEnd={markerLabelsHandler}
        ignoreHidden={true}
        averageCenter
        enableRetinaIcons
        gridSize={20}
      >
        {(clusterer) =>
          pos.map(
            (position) =>
              isVisible(position.deviceId) && (
                <Marker
                  key={position.deviceId}
                  onClick={() => {
                    dispatch(followDevice(position.deviceId));
                    dispatch(selectDevice(null));
                  }}
                  position={{
                    lat: position.latitude,
                    lng: position.longitude,
                  }}
                  icon={GetMarker(createFeature(position))}
                  title={createFeature(position).name}
                  clusterer={clusterer}
                />
              )
          )
        }
      </MarkerClusterer>
      {markerLabels}
    </>
  );
};

const mapStateToProps = (state) => {
  return {
    data: state,
  };
};

export default connect(mapStateToProps)(MapViewDefault);
