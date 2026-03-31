/* eslint-disable no-lone-blocks */
import React from 'react';
import moment from 'moment';
import { GetSpeedValue } from '../../helpers/deviceStatuses';
import { ShowAddress } from '../../helpers/geocoder';
import { useDispatch } from 'react-redux';
import { updateAddress } from '../../redux/actions/PositionActions';

const HistoryPositionsRow = ({ data, onClick, isCurrent }) => {
  const dispatch = useDispatch();
  return (
    <tr
      id={`hpr-${data.id}`}
      className={`history-row ${isCurrent ? 'current' : ''}`}
      key={data.id}
      onClick={() => onClick(data)}
    >
      <td className='hr-pos-time py-1'>
        {moment(data.fixTime).format('YYYY-MM-DD hh:mm:ss a')}
      </td>
      <td className='hr-coords py-1 text-center'>
        <a
          className='hr-coords-link text-white'
          href={`http://www.google.com/maps/place/${data.latitude},${data.longitude}`}
          target='_blank'
          rel='noopener noreferrer'
        >
          {`${data.latitude.toFixed(6)}${'\u00b0'}, ${data.longitude.toFixed(
            6
          )}${'\u00b0'}`}
        </a>
      </td>
      <td className='hr-altitude py-1 text-center'>{`${data.altitude} m`}</td>
      <td className='hr-course-icon py-1'>{`${data.altitude}${'\u00b0'}`}</td>
      <td className='hr-speed py-1 text-center'>{GetSpeedValue(data.speed)}</td>
      <td className='hr-attributes py-1'>
        {data.address ? (
          <span className='text-small text-white'>{data.address}</span>
        ) : (
          <span
            className='text-small text-white show-address'
            onClick={() => {
              const address = ShowAddress({
                lat: data.latitude,
                lon: data.longitude,
              });
              address.then((res) => {
                const updated_position = Object.assign(data, {
                  address: res,
                });
                dispatch(updateAddress(updated_position));
              });
            }}
          >
            Show Address
          </span>
        )}
      </td>
    </tr>
  );
};

export default HistoryPositionsRow;
