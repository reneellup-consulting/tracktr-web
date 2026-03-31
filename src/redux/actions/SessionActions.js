import { UPDATE_SERVER, UPDATE_USER } from '../constants';

export const updateServer = (server) => {
  return {
    type: UPDATE_SERVER,
    payload: server,
  };
};

export const updateUser = (user) => {
  return {
    type: UPDATE_USER,
    payload: user,
  };
};
