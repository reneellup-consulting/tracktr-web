import { connect, useDispatch, useSelector } from 'react-redux';
import { useEffectAsync } from './helpers/useEffectAsync';
import { updateGeofences } from './redux/actions/GeofencesActions';
import { updateGroups } from './redux/actions/GroupsActions';
import { updateDrivers } from './redux/actions/DriversActions';
import { updateMaintenances } from './redux/actions/MaintenanceActions';

const CachingController = () => {
  const dispatch = useDispatch();
  const authenticated = useSelector((state) => !!state.SessionReducer.user);

  useEffectAsync(async () => {
    if (authenticated) {
      const response = await fetch('/api/geofences');
      if (response.ok) {
        dispatch(updateGeofences(await response.json()));
      }
    }
  }, [authenticated]);

  useEffectAsync(async () => {
    if (authenticated) {
      const response = await fetch('/api/groups');
      if (response.ok) {
        dispatch(updateGroups(await response.json()));
      }
    }
  }, [authenticated]);

  useEffectAsync(async () => {
    if (authenticated) {
      const response = await fetch('/api/drivers');
      if (response.ok) {
        dispatch(updateDrivers(await response.json()));
      }
    }
  }, [authenticated]);

  useEffectAsync(async () => {
    if (authenticated) {
      const response = await fetch('/api/maintenance');
      if (response.ok) {
        dispatch(updateMaintenances(await response.json()));
      }
    }
  }, [authenticated]);

  return null;
};

export default connect()(CachingController);
