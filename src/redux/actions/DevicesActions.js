import {
  REFRESH_DEVICES,
  REMOVE_DEVICE,
  SELECT_DEVICE,
  FOLLOW_DEVICE,
  UPDATE_DEVICES,
  SHOW_ROUTES_FILTER,
} from '../constants';

export const refreshDevices = (devices) => ({
  type: REFRESH_DEVICES,
  payload: devices,
});

export const updateDevices = (devices) => ({
  type: UPDATE_DEVICES,
  payload: devices,
});

export const selectDevice = (device) => ({
  type: SELECT_DEVICE,
  payload: device,
});

export const followDevice = (device) => ({
  type: FOLLOW_DEVICE,
  payload: device,
});

export const removeDevice = (device) => ({
  type: REMOVE_DEVICE,
  payload: device,
});

export const showRoutesFilter = (filter) => ({
  type: SHOW_ROUTES_FILTER,
  payload: filter,
});
