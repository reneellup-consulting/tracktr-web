import { UPDATE_GROUPS } from '../constants';

export const updateGroups = (groups) => ({
  type: UPDATE_GROUPS,
  payload: groups,
});
