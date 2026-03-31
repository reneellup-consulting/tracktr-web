import moment from 'moment';
import React, { useEffect, useRef, useState } from 'react';
import ApexCharts from 'apexcharts';
import ReactApexChart from 'react-apexcharts';
import _ from 'lodash';
// import _ from 'lodash';

const HistorySpeedChart = ({ data, slider }) => {
  const [lastData, setLastData] = useState([]);
  const [firstSliderVal, setFirstSliderVal] = useState(0);

  const chartData = useRef([]);
  const areaData = useRef([]);
  const XAXISRANGE = 1000000;

  let series = [
    {
      type: 'line',
      name: 'Speed',
      data: chartData.current.slice(),
    },
    {
      type: 'area',
      name: 'Altitude',
      data: areaData.current.slice(),
    },
  ];

  const options = {
    chart: {
      id: 'realtime',
      foreColor: '#fff',
      animations: {
        enabled: true,
        easing: 'linear',
        dynamicAnimation: {
          speed: 1000,
        },
      },
      zoom: {
        type: 'y',
        enabled: true,
        autoScaleYaxis: true,
      },
      toolbar: {
        autoSelected: 'pan',
        tools: {
          download: false,
          zoom: true,
          zoomin: true,
          zoomout: true,
        },
      },
    },
    legend: {
      show: true,
      floating: true,
      horizontalAlign: 'center',
      position: 'top',
    },
    title: {
      text: 'Speed, Altitude & Fuel Chart',
      align: 'left',
      margin: 10,
      offsetX: 0,
      offsetY: 0,
      floating: true,
      style: {
        fontFamily: 'Nunito',
        color: '#fff',
      },
    },
    colors: ['#FCCF31', 'rgba(136, 136, 136, 0.300)', '#f02fc2'],
    stroke: {
      curve: 'smooth',
      width: 3,
    },
    dataLabels: {
      enabled: false,
    },
    grid: {
      show: false
      // borderColor: '#444444',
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
        format: 'dd-MMM h:mm TT',
        datetimeUTC: false,
        offsetX: 0,
      },
    },
    fill: {
      type: 'gradient',
      gradient: {
        gradientToColors: ['#F55555', 'rgba(136, 136, 136, 0.200)', '#6094ea'],
      },
      opacity: [1, 0.5],
    },
    tooltip: {
      theme: 'dark',
      x: {
        formatter: function (val) {
          return moment(new Date(val)).format('dd-MMM h:mm:ss');
        },
      },
      y: [
        {
          formatter: function (val) {
            if (val === -1) {
              return 0 + ' kph';
            } else {
              return val + ' kph';
            }
          },
        },
        {
          formatter: function (val) {
            if (val === -1) {
              return 0 + ' m';
            } else {
              return val + ' m';
            }
          },
        },
      ],
    },
    yaxis: [
      {
        opposite: true,
        tickAmount: 4,
        title: {
          text: 'Speed (kph)',
        },
      },
      {
        tickAmount: 4,
        title: {
          text: 'Altitude (meters)',
        },
      },
    ],
    // yaxis: {
    //   decimalsInFloat: 2,
    //   opposite: true,
    //   min: 0,
    //   max: 160,
    //   tickAmount: 4,
    //   labels: {
    //     offsetX: -10,
    //   },
    // },
  };

  useEffect(() => {
    chartData.current = [];
    setFirstSliderVal(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (lastData.length === 0 && slider !== 0) {
      setFirstSliderVal(slider);
      const d = {
        x: slider,
        y: -1,
      };
      chartData.current.push(d);
      const a = {
        x: slider,
        y: -1,
      };
      areaData.current.push(a);
    }
    if (slider === firstSliderVal) {
      chartData.current = [];
      areaData.current = [];
    }
    if (!_.isEqual(lastData, data)) {
      chartData.current = [];
      areaData.current = [];
      data.forEach((element) => {
        const d = {
          x: element.fixTime,
          y: _.isEmpty(chartData.current) ? -1 : element.speed,
        };
        chartData.current.push(d);
        const a = {
          x: element.fixTime,
          y: _.isEmpty(areaData.current) ? -1 : element.altitude,
        };
        areaData.current.push(a);
      });
      setLastData(data);
    } else {
      let d;
      let a;
      if (!_.isEmpty(chartData.current) && chartData.current.length > 1) {
        d = {
          x: slider,
          y:
            chartData.current[chartData.current.length - 1].y === -1
              ? 0
              : chartData.current[chartData.current.length - 1].y,
        };
        a = {
          x: slider,
          y:
            areaData.current[areaData.current.length - 1].y === -1
              ? 0
              : areaData.current[areaData.current.length - 1].y,
        };
      } else {
        d = {
          x: slider,
          y: _.isEmpty(chartData.current)
            ? -1
            : chartData.current[chartData.current.length - 1].y === 0
            ? -1
            : chartData.current[chartData.current.length - 1].y,
        };
        a = {
          x: slider,
          y: _.isEmpty(areaData.current)
            ? -1
            : areaData.current[areaData.current.length - 1].y === 0
            ? -1
            : areaData.current[areaData.current.length - 1].y,
        };
      }
      chartData.current.push(d);
      areaData.current.push(a);
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, slider]);

  useEffect(() => {
    ApexCharts.exec('realtime2', 'updateSeries', [
      {
        // name: 'Speed',
        data: chartData.current,
      },
      {
        // name: 'Altitude',
        data: areaData.current,
      },
    ]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chartData.current]);

  return (
    <ReactApexChart
      options={options}
      series={series}
      type='line'
      height={230}
    />
  );
};

export default HistorySpeedChart;
