import React from 'react';

import { ReactComponent as EventIcon } from '../../assets/svg/history-event.svg';
import { ReactComponent as EventPark } from '../../assets/svg/history-park.svg';
import { ReactComponent as EventTrip } from '../../assets/svg/history-trip.svg';
import { ReactComponent as EventTripEvent } from '../../assets/svg/history-tripend.svg';
import { ReactComponent as EventGeofence } from '../../assets/svg/history-geofence.svg';
import { ReactComponent as EventStop } from '../../assets/svg/history-stop.svg';
import moment from 'moment';

const HistoryRow = ({ data, onClick, isCurrent }) => {
  const getEventIcon = (eType) => {
    switch (eType) {
      case 'alarm':
        return <EventIcon />;
      case 'park':
        return <EventPark />;
      case 'geofence':
        return <EventGeofence />;
      case 'trip-start':
        return <EventTrip />;
      case 'trip-end':
        return <EventTripEvent />;
      case 'end':
        return <EventStop />;
      default:
        break;
    }
  };

  return (
    <tr className={`history-row ${isCurrent ? 'current': ''}`} key={data.id} onClick={()=>onClick(data)}>
      <td className='hr-icon py-1'>
        <span>{getEventIcon(data.type)}</span>
      </td>
      <td className='hr-time py-1'>{moment(data.time).format('YYYY-MM-DD hh:mm a')}</td>
      <td className='hr-info py-1'>{data.information}</td>
    </tr>
  );
};

export default HistoryRow;
