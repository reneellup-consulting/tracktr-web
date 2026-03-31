import React from 'react'

import './statistics.css'

const Statistics = ({ data }) => {
  return (
    <table>
      <tbody>
        {data.map((stat) => {
          return (
            <tr className='statistics' key={stat.id}>
              <td>
                <span>{stat.name}</span>
              </td>
              <td className='text-right'>
                <span>{stat.value}</span>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};

export default Statistics
