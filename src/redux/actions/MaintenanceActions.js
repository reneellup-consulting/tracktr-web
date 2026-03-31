import { UPDATE_MAINTENANCES } from '../constants';

export const updateMaintenances = (maintenances) => ({
  type: UPDATE_MAINTENANCES,
  payload: maintenances,
});
