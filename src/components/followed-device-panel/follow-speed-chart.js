import React, { useEffect, useRef, useState } from 'react';
import { Chart } from 'chart.js';
import { useEffectAsync } from '../../helpers/useEffectAsync';
import moment from 'moment';
import { GetSpeedValue } from '../../helpers/deviceStatuses';
import { useDispatch } from 'react-redux';
import { initFollowSpeed } from '../../redux/actions/DevicesActions';
import { followSpeedChartOptions } from '../charts/config';

// const areaChartData = {
//     labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
//     datasets: [
//       {
//         label: 'Speed',
//         data: [54, 63, 60, 65, 60, 68, 60],
//         borderColor: '#faa307',
//         pointBackgroundColor: '#242224',
//         pointBorderColor: '#faa307',
//         pointHoverBackgroundColor: '#faa307',
//         pointHoverBorderColor: '#242224',
//         pointRadius: 4,
//         pointBorderWidth: 2,
//         pointHoverRadius: 5,
//         fill: false,
//         borderWidth: 2,
//         backgroundColor: ['rgba(72, 72, 72, 0.323)'],
//       },
//     ],
//   };

const FollowSpeedChart = ({ data, follow, shadow = false }) => {
  const chartContainer = useRef(null);
  // const chartData = useRef({});
  // const labels = useRef([]);
  const dispatch = useDispatch();
  const [, setChartInstance] = useState(null);

  useEffect(() => {
    // console.log(data);
  }, [data]);

  // positions?from=2021-12-20T00:00:00Z&to=2021-12-20T05:06:30Z&deviceId=3
  useEffectAsync(async () => {
    if (follow) {
      const selectedFrom = moment().subtract(5, 'hours').toISOString();
      const selectedTo = moment().toISOString();
      const response = await fetch(
        `/api/positions?from=${selectedFrom}&to=${selectedTo}&deviceId=${follow}`
      );
      if (response.ok) {
        const data = await response.json();
        let spds = [];
        data.forEach((element) => {
          const d = {
            x: moment(element.fixTime).format('YYYY-MM-DD HH:mm:ss'),
            y: GetSpeedValue(element.speed),
          };
          spds.push(d);
        });
        dispatch(initFollowSpeed(spds));
      }
    }
  }, [follow]);

  useEffect(() => {
    if (chartContainer && chartContainer.current) {
      if (shadow) {
        Chart.defaults.lineWithShadow = Chart.defaults.line;
        Chart.controllers.lineWithShadow = Chart.controllers.line.extend({
          draw(ease) {
            Chart.controllers.line.prototype.draw.call(this, ease);
            const {
              chart: { ctx },
            } = this;
            ctx.save();
            ctx.shadowColor = 'rgba(0,0,0,0.15)';
            ctx.shadowBlur = 10;
            ctx.shadowOffsetX = 0;
            ctx.shadowOffsetY = 10;
            ctx.responsive = true;
            ctx.stroke();
            Chart.controllers.line.prototype.draw.apply(this, arguments);
            ctx.restore();
          },
        });
      }
      const context = chartContainer.current.getContext('2d');
      const newChartInstance = new Chart(context, {
        type: shadow ? 'lineWithShadow' : 'line',
        options: followSpeedChartOptions,
        data : { datasets: [data]}
      });
      setChartInstance(newChartInstance);
    }
  }, [chartContainer, data, shadow]);

  return <canvas ref={chartContainer} />;
};

export default FollowSpeedChart;
