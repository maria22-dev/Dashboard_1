var chartDom = document.getElementById('main');
var myChart = echarts.init(chartDom);

var option = {
  series: [
    {
      type: 'gauge',
      progress: {
        show: true,
        itemStyle: {
          // التدرج الأخضر فقط للشريط الأمامي
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 1,
            y2: 0,
            colorStops: [
              { offset: 0, color: '#108b83' }, // بداية التدرج
              { offset: 1, color: '#64e4d7ff' }  // نهاية التدرج
            ]
          }
        }
      },
      axisLine: {
        lineStyle: {
          width: 20,
          // الخلفية فقط بلون واحد
          color: [[1, '#dededeff']]
        }
      },
      axisTick: { show: false },
      splitLine: { show: false },
      axisLabel: { show: false },
      pointer: { show: false },
      detail: {
        formatter: '65%',
        color: '#108b83',
        fontSize: 30,
        fontWeight: 'bold'
      },
      data: [{ value: 65 }]
    }
  ]
};

myChart.setOption(option);


//  //////////////////////////////////////////////////////////
var chartDom = document.getElementById('ma');
var myChart = echarts.init(chartDom);

var option = {
  series: [
    {
      type: 'gauge',
      progress: {
        show: true,
        itemStyle: {
          // التدرج الأخضر فقط للشريط الأمامي
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 1,
            y2: 0,
            colorStops: [
              { offset: 0, color: '#108b83' }, // بداية التدرج
              { offset: 1, color: '#64e4d7ff' }  // نهاية التدرج
            ]
          }
        }
      },
      axisLine: {
        lineStyle: {
          width: 20,
          // الخلفية فقط بلون واحد
          color: [[1, '#dededeff']]
        }
      },
      axisTick: { show: false },
      splitLine: { show: false },
      axisLabel: { show: false },
      pointer: { show: false },
      detail: {
        formatter: '65%',
        color: '#108b83',
        fontSize: 30,
        fontWeight: 'bold'
      },
      data: [{ value: 65 }]
    }
  ]
};

myChart.setOption(option);
/////////////////////////////////////////////////////////////
var chartDom = document.getElementById('mai');
var myChart = echarts.init(chartDom);

var option = {
  series: [
    {
      type: 'gauge',
      progress: {
        show: true,
        itemStyle: {
          // التدرج الأخضر فقط للشريط الأمامي
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 1,
            y2: 0,
            colorStops: [
              { offset: 0, color: '#108b83' }, // بداية التدرج
              { offset: 1, color: '#64e4d7ff' }  // نهاية التدرج
            ]
          }
        }
      },
      axisLine: {
        lineStyle: {
          width: 20,
          // الخلفية فقط بلون واحد
          color: [[1, '#dededeff']]
        }
      },
      axisTick: { show: false },
      splitLine: { show: false },
      axisLabel: { show: false },
      pointer: { show: false },
      detail: {
        formatter: '65%',
        color: '#108b83',
        fontSize: 30,
        fontWeight: 'bold'
      },
      data: [{ value: 65 }]
    }
  ]
};

myChart.setOption(option);


