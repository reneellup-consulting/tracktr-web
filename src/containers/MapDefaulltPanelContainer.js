import { connect } from 'react-redux';
import MapDefaultPanel from '../components/map-default-panel/index';

const mapStateToProps = (state) => {
  return {
    data: state,
  };
};

const MapDefaultPanelContainer = connect(mapStateToProps)(MapDefaultPanel);

export default MapDefaultPanelContainer;
