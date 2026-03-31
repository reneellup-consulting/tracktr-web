import { UPDATE_ADDRESS, UPDATE_POSITIONS } from '../constants';

export const updatePositions = (positions) => ({
  type: UPDATE_POSITIONS,
  payload: positions,
});

export const updateAddress = (payload) => ({
  type: UPDATE_ADDRESS,
  payload,
});
