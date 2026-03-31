import moment from 'moment';
import { speedFromKnots } from './converter';

// Get Status Color
export const GetStatusColor = (status) => {
  switch (status) {
    case 'online':
      return '#70E000';
    case 'offline':
      return '#DC2F02';
    case 'unknown':
    default:
      return '#1C1F22';
  }
};

// Get Battery Status
// const getBatteryStatus = (batteryLevel) => {
//   if (batteryLevel >= 70) {
//     return '#70E000';
//   }
//   if (batteryLevel > 30) {
//     return '#1C1F22';
//   }
//   return '#DC2F02';
// };

// Get Motion Status
export const GetMotionStatus = (motion, status) => {
  // console.log(status)
  switch (motion) {
    case true:
      if (status === 'unknown') {
        return 'unknown';
      } else {
        return status === 'offline' ? 'static' : 'moving';
      }
    case false:
      if (status === 'unknown') {
        return 'unknown';
      } else {
        return 'static';
      }
    default:
      return 'unknown';
  }
};

// const lastUpdateFormatter = (value) => {
//   let interval;
//   if (value < 0) {
//     value = 0;
//   }
//   interval = Math.floor(value / 86400);
//   if (interval > 1) {
//     return interval + ' Days';
//   }
//   interval = Math.floor(value / 3600);
//   if (interval > 1) {
//     return interval + ' Hrs';
//   }
//   return Math.floor(value / 60) + ' Mins';
// };

// Get Speed Value in kph
export const GetSpeedValue = (value) => {
  return speedFromKnots(value, 'kmh').toFixed(2) + ' kph';
};

// Get Speed or Duration
export const GetSpeedOrDuration = (motion, status, value, lastUpdate) => {
  switch (motion) {
    case true:
      if (status === 'online') {
        return speedFromKnots(value, 'kmh').toFixed(2) + ' kph';
      } else {
        let t1 = new Date();
        let t2 = new Date(lastUpdate);
        let dif = t1.getTime() - t2.getTime();
        let Seconds_from_T1_to_T2 = dif / 1000;
        let Seconds_Between_Dates = Math.abs(Seconds_from_T1_to_T2);
        // return lastUpdateFormatter(Seconds_Between_Dates);
        return (
          'for ' + moment.duration(Seconds_Between_Dates, 'seconds').humanize()
        );
      }

    case false:
      let t1 = new Date();
      let t2 = new Date(lastUpdate);
      let dif = t1.getTime() - t2.getTime();
      let Seconds_from_T1_to_T2 = dif / 1000;
      let Seconds_Between_Dates = Math.abs(Seconds_from_T1_to_T2);
      // return lastUpdateFormatter(Seconds_Between_Dates);
      return (
        'for ' + moment.duration(Seconds_Between_Dates, 'seconds').humanize()
      );
    default:
      break;
  }
};

// Get Duration Only
export const GetDuration = (value) => {
  return moment.duration(value).humanize();
};
