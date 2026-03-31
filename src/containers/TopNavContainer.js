import { connect } from 'react-redux';
import TopNav from '../components/top-nav';
import SideBarMenuAction from '../redux/actions/SideBarMenuAction';

const mapStateToProps = (state) => {
  return {
    data: state,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    onShowSideBarMenu: (data) => dispatch(SideBarMenuAction.showSideBarMenu(data)),
  };
};

const TopNavContainer = connect(mapStateToProps, mapDispatchToProps)(TopNav)

export default TopNavContainer;