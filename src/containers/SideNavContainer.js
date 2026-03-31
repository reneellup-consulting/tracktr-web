import { connect } from 'react-redux';
import SideNav from '../components/side-nav';

const mapStateToProps = (state) => {
  return {
    data: state,
  };
};

const SideNavContainer = connect(mapStateToProps)(SideNav);

export default SideNavContainer;
