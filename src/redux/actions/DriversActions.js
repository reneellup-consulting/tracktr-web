import { UPDATE_DRIVERS } from '../constants';

export const updateDrivers = (drivers) => ({
  type: UPDATE_DRIVERS,
  payload: drivers,
});
