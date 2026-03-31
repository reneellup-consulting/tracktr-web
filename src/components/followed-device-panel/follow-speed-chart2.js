import React, { useEffect, useRef } from 'react';
import ApexCharts from 'apexcharts';
import ReactApexChart from 'react-apexcharts';
import moment from 'moment';
import { GetSpeedValue } from '../../helpers/deviceStatuses';
import { useSelector } from 'react-redux';
import _ from 'lodash';
import { useEffectAsync } from '../../helpers/useEffectAsync';

const FollowSpeedChart2 = ({ follow }) => {
  const positions = useSelector((state) =>
    Object.values(state.PositonsReducer.positions)
  );
  const speedData = useRef([]);
  const followPos = useRef();
  const XAXISRANGE = 1000000;
  const oldPos = useRef();

  const safe = useRef(false);

  const series = [
    {
      data: speedData.current.slice(),
    },
  ];

  const options = {
    chart: {
      id: 'realtime',
      type: 'line',
      foreColor: '#fff',
      animations: {
        enabled: true,
        easing: 'linear',
        dynamicAnimation: {
          speed: 1000,
        },
      },
      toolbar: {
        show: false,
      },
      zoom: {
        enabled: true,
      },
    },
    title: {
      text: 'Speed Chart',
      align: 'center',
      margin: 10,
      offsetX: 0,
      offsetY: 0,
      floating: true,
      style: {
        fontFamily: 'Nunito',
        color: '#fff',
      },
    },
    colors: ['#FCCF31', '#17ead9', '#f02fc2'],
    stroke: {
      curve: 'smooth',
      width: 3,
    },
    dataLabels: {
      enabled: false,
    },
    grid: {
      borderColor: '#444444',
    },
    xaxis: {
      type: 'datetime',
      range: XAXISRANGE,
      axisTicks: {
        color: '#333',
      },
      axisBorder: {
        color: '#333',
      },
      labels: {
        format: 'HH:mm',
        datetimeUTC: false,
        offsetX: 10,
      },
    },
    fill: {
      type: 'gradient',
      gradient: {
        gradientToColors: ['#F55555', '#6078ea', '#6094ea'],
      },
    },
    tooltip: {
      theme: 'dark',
      x: {
        formatter: function (val) {
          return moment(new Date(val)).format('HH:mm:ss');
        },
      },
      y: {
        formatter: function (val) {
          if (val === -1) {
            return 0 + ' kph';
          } else {
            return val + ' kph';
          }
        },
      },
    },
    yaxis: {
      decimalsInFloat: 2,
      opposite: true,
      min: 0,
      max: 160,
      tickAmount: 4,
      labels: {
        offsetX: -10,
      },
    },
  };

  useEffectAsync(async () => {
    safe.current = false;
    speedData.current = [];
    if (follow) {
      const selectedFrom = moment().subtract(1, 'hours').toISOString();
      const selectedTo = moment().toISOString();
      const response = await fetch(
        `/api/positions?from=${selectedFrom}&to=${selectedTo}&deviceId=${follow}`
      );
      if (response.ok) {
        const data = await response.json();
        let x = 0;
        if (!_.isEmpty(data)) {
          data.forEach((element) => {
            const stillUtc = moment(element.fixTime).toDate();
            const spd = parseFloat(GetSpeedValue(element.speed));
            const d = {
              x: stillUtc.getTime(),
              y: x === 0 && spd === 0 ? -1 : spd,
            };
            speedData.current.push(d);
            x = x + 1;
          });
          ApexCharts.exec('realtime', 'updateSeries', [
            {
              name: 'Speed',
              data: speedData.current,
            },
          ]);
        } else {
          const pos = _.find(positions, function (obj) {
            return obj.deviceId === follow;
          });
          const stillUtc = moment().toDate();
          const spd = parseFloat(GetSpeedValue(pos.speed));
          const d = {
            x: stillUtc.getTime(),
            y: spd !== 0 ? spd - 1 : -1,
          };
          speedData.current.push(d);
          ApexCharts.exec('realtime', 'updateSeries', [
            {
              name: 'Speed',
              data: speedData.current,
            },
          ]);
        }
      }
    }
    safe.current = true;
  }, [follow]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (follow && safe.current) {
        if (oldPos.current !== followPos.current.id) {
          const stillUtc = moment().toDate();
          const spd = parseFloat(GetSpeedValue(followPos.current.speed));
          const d = {
            x: stillUtc.getTime(),
            y: spd,
          };
          speedData.current.push(d);
          ApexCharts.exec('realtime', 'updateSeries', [
            {
              name: 'Speed',
              data: speedData.current,
            },
          ]);
          oldPos.current = followPos.current.id;
        } else {
          const stillUtc = moment().toDate();
          const spd = parseFloat(GetSpeedValue(followPos.current.speed));
          const d = {
            x: stillUtc.getTime(),
            y: spd,
          };
          speedData.current.push(d);
          // TypeError: Cannot read properties of null (reading 'resetSeries')
          if (!_.isEmpty(speedData.current)) {
            ApexCharts.exec('realtime', 'updateSeries', [
              {
                name: 'Speed',
                data: speedData.current,
              },
            ]);
          }
        }
      }
    }, 15000);
    return () => clearInterval(interval);

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (follow) {
      const pos = _.find(positions, function (obj) {
        return obj.deviceId === follow;
      });
      followPos.current = pos;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [positions]);

  return <ReactApexChart options={options} series={series} type='line' />;
};

export default FollowSpeedChart2;
