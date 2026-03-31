import {
    REFRESH_ASSETS,
    REMOVE_ASSET,
    SELECT_ASSET,
    FOLLOW_ASSET,
    UPDATE_ASSETS,
  } from '../constants';

  export const refreshAssets = (assets) => ({
    type: REFRESH_ASSETS,
    payload: assets,
  });
  
  export const updateAssets = (assets) => ({
    type: UPDATE_ASSETS,
    payload: assets,
  });
  
  export const selectAsset = (asset) => ({
    type: SELECT_ASSET,
    payload: asset,
  });
  
  export const followAsset = (asset) => ({
    type: FOLLOW_ASSET,
    payload: asset,
  });
  
  export const removeAsset = (asset) => ({
    type: REMOVE_ASSET,
    payload: asset,
  });
  