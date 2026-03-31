import React from 'react';

import IntlMessages from '../../helpers/IntlMessages';

import './events-list.css';

const EventsList = ({ data }) => {
  return (
    <table>
      <thead>
        <tr role='row'>
          <th className='asset'>
            <IntlMessages id='events.th.assets' />
          </th>
          <th className='event'>
            <IntlMessages id='events.th.event' />
          </th>
          <th className='time'>
            <IntlMessages id='events.th.time' />
          </th>
        </tr>
      </thead>
      <tbody>
        {data.map((row) => {
          return (
            <tr className='event' key={row.id}>
              <td className='asset'>{row.asset}</td>
              <td className='event'>{row.event}</td>
              <td className='time'>{row.time}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};

export default EventsList;
