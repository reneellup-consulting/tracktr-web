import React from 'react';
import TrackerMap from '../../../components/tracker-map';

// import FloatingSearch from '../../../components/floating-search';
// import MapViewSelector from '../../../components/map-view-selector';
// import BelowNav from '../../../components/below-nav';
import MapSideControls from '../../../components/map-side-controls';
import MapFooter from '../../../components/map-footer';
import SideNavContainer from '../../../containers/SideNavContainer';
// import MapDefaultPanelContainer from '../../../containers/MapDefaulltPanelContainer';
// eslint-disable-next-line no-unused-vars
import MapDevicesPanel from '../../../components/map-devices-panel';
import MapViewDefault from '../../../components/tracker-map/map/map-view-default';
import { connect, useSelector } from 'react-redux';
import FollowedDevicePanel from '../../../components/followed-device-panel';
import MapAssetsPanel from '../../../components/map-assets-panel';

const Map = () => {
  const server = useSelector((state) => state.SessionReducer.server);
  return (
    <>
      <TrackerMap
        server={server}
        isMarkerShown={false}
      >
        <MapViewDefault />
      </TrackerMap>
      {/* <FloatingSearch /> */}
      {/* <MapViewSelector /> */}
      {/* <MapDefaultPanelContainer /> */}
      {/* <MapDevicesPanel /> */}
      <MapAssetsPanel />
      <FollowedDevicePanel />
      {/* <BelowNav /> */}
      <MapSideControls />
      <MapFooter />
      <SideNavContainer />
    </>
  );
};

export default connect()(Map);
