import { SHOW_SIDEBAR_MENU } from '../constants';

const showSideBarMenu = (data) => {
  return {
    type: SHOW_SIDEBAR_MENU,
    data: data
  };
};

const exportDefault = {
  showSideBarMenu,
};

export default exportDefault;
