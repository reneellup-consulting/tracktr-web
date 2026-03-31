import { REFRESH_GEOFENCES, UPDATE_GEOFENCES } from '../constants';

export const refreshGeofences = (geofences) => ({
  type: REFRESH_GEOFENCES,
  payload: geofences,
});

export const updateGeofences = (geofences) => ({
  type: UPDATE_GEOFENCES,
  payload: geofences,
});
