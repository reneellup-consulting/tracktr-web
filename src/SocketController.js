import { connect, useDispatch, useSelector } from 'react-redux';
import { useHistory } from 'react-router';
import { useLocation } from 'react-router-dom';
import { useEffectAsync } from './helpers/useEffectAsync';
import { refreshDevices, updateDevices } from './redux/actions/DevicesActions';
import { updateServer, updateUser } from './redux/actions/SessionActions';
import { updatePositions } from './redux/actions/PositionActions';

const displayNotifications = (events) => {
  if (events) {
    events.forEach((event) => {
      console.log(event);
    });
  }
};

const SocketController = () => {
  const dispatch = useDispatch();
  const history = useHistory();
  const location = useLocation();
  const authenticated = useSelector((state) => !!state.SessionReducer.user);

  const connectSocket = () => {
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const socket = new WebSocket(
      `${protocol}//${window.location.host}/api/socket`
    );

    socket.onclose = () => {
      setTimeout(() => connectSocket(), 60 * 1000);
    };

    socket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.devices) {
        // console.log('Devices:', data.devices);
        dispatch(updateDevices(data.devices));
      }
      if (data.positions) {
        // console.log('Positions:', data.positions);
        dispatch(updatePositions(data.positions));
      }
      if (data.events) {
        // console.log('Events:', data.events);
        displayNotifications(data.events);
      }
    };
  };

  useEffectAsync(async () => {
    const response = await fetch('/api/server');
    if (response.ok) {
      dispatch(updateServer(await response.json()));
    }
  }, []);

  useEffectAsync(async () => {
    const locationPath = location.pathname;
    const extractedPath = locationPath.substring(0, locationPath.lastIndexOf('/'));
    if (authenticated) {
      const response = await fetch('/api/devices');
      if (response.ok) {
        dispatch(refreshDevices(await response.json()));
      }
      connectSocket();
    } else if (extractedPath === '/shared/limited') {
      // TODO: Logout current user if authenticated
      // TODO: Check if shareId is valid if not delete the record from the database
      // TODO: Login the default guest user
      // TODO: Fetch only the devices that are shared with the guest user
    }
    else {
      const response = await fetch('/api/session');
      if (response.ok) {
        dispatch(updateUser(await response.json()));
      } else {
        history.push('/auth/login');
      }
    }
  }, [authenticated]);

  return null;
};

export default connect()(SocketController);
