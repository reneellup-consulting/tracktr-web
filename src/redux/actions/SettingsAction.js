import { CHANGE_LOCALE } from '../constants';

const changeLocale = (locale) => {
  return {
    type: CHANGE_LOCALE,
    data: locale,
  };
};

const exportDefault = {
  changeLocale,
};

export default exportDefault;
