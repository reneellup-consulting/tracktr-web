import moment from 'moment';

export const formatBoolean = (value) =>
  value ? 'Yes' : 'No';

export const formatNumber = (value, precision = 1) =>
  Number(value.toFixed(precision));

export const formatDate = (value, format = 'YYYY-MM-DD HH:mm') =>
  moment(value).format(format);

export const formatPosition = (value, key) => {
  if (value != null && typeof value === 'object') {
    value = value[key];
  }
  switch (key) {
    case 'fixTime':
    case 'deviceTime':
    case 'serverTime':
    case 'eventTime':
      return moment(value).format('LLL');
    case 'latitude':
    case 'longitude':
      return value.toFixed(5);
    case 'speed':
    case 'course':
      return value.toFixed(1);
    case 'batteryLevel':
      return `${value}%`;
    default:
      if (typeof value === 'number') {
        return formatNumber(value);
      }
      if (typeof value === 'boolean') {
        return formatBoolean(value);
      }
      return value;
  }
};

export const formatDistance = (value, unit) => {
  switch (unit) {
    case 'mi':
      return `${(value * 0.000621371).toFixed(2)} Mi`;
    case 'nmi':
      return `${(value * 0.000539957).toFixed(2)} Nmi`;
    case 'km':
    default:
      return `${(value * 0.001).toFixed(2)} Km`;
  }
};

export const formatSpeed = (value, unit) => {
  switch (unit) {
    case 'kmh':
      return `${(value * 1.852).toFixed(2)} Kmh`;
    case 'mph':
      return `${(value * 1.15078).toFixed(2)} Mph`;
    case 'kn':
    default:
      return `${(value * 1).toFixed(2)} Kn`;
  }
};

export const formatVolume = (value, unit) => {
  switch (unit) {
    case 'impGal':
      return `${(value / 4.546).toFixed(2)} Gal`;
    case 'usGal':
      return `${(value / 3.785).toFixed(2)} Gal`;
    case 'ltr':
    default:
      return `${(value / 1).toFixed(2)} Ltr`;
  }
};

export const formatHours = (value) => moment.duration(value).humanize();

export const formatCoordinate = (key, value, unit) => {
  let hemisphere;
  let degrees;
  let minutes;
  let seconds;
  if (key === 'latitude') {
    hemisphere = value >= 0 ? 'N' : 'S';
  } else {
    hemisphere = value >= 0 ? 'E' : 'W';
  }

  switch (unit) {
    case 'ddm':
      value = Math.abs(value);
      degrees = Math.floor(value);
      minutes = (value - degrees) * 60;
      return `${degrees}° ${minutes.toFixed(6)}' ${hemisphere}`;
    case 'dms':
      value = Math.abs(value);
      degrees = Math.floor(value);
      minutes = Math.floor((value - degrees) * 60);
      seconds = Math.round((value - degrees - minutes / 60) * 3600);
      return `${degrees}° ${minutes}' ${seconds}" ${hemisphere}`;
    default:
      return `${value.toFixed(6)}°`;
  }
};

// export const getStatusColor = (status) => {
//   switch (status) {
//     case 'online':
//       return 'green';
//     case 'offline':
//       return 'red';
//     case 'unknown':
//     default:
//       return 'gray';
//   }
// };

// export const getBatteryStatus = (batteryLevel) => {
//   if (batteryLevel >= 70) {
//     return 'green';
//   }
//   if (batteryLevel > 30) {
//     return 'gray';
//   }
//   return 'red';
// };
