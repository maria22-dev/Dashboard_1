 var options = {
          series: [{
          name: 'Net Profit',
          data: [44, 55, 57, 56, 61, 58, 63, 60, 66]
        }, {
          name: 'Revenue',
          data: [76, 85, 101, 98, 87, 105, 91, 114, 94]
        }, {
          name: 'Free Cash Flow',
          data: [35, 41, 36, 26, 45, 48, 52, 53, 41]
        }],
          chart: {
          type: 'bar',
          height: 350
        },
        plotOptions: {
          bar: {
            horizontal: false,
            columnWidth: '55%',
            borderRadius: 5,
            borderRadiusApplication: 'end'
          },
        },
        dataLabels: {
          enabled: false
        },
        stroke: {
          show: true,
          width: 2,
          colors: ['transparent']
        },
        xaxis: {
          categories: ['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
        },
        yaxis: {
          title: {
            text: '$ (thousands)'
          }
        },
        fill: {
          opacity: 1
        },
        tooltip: {
          y: {
            formatter: function (val) {
              return "$ " + val + " thousands"
            }
          }
        }
        };

        var chart = new ApexCharts(document.querySelector("#chart"), options);
        chart.render();


    // ...////////////////////////////////////////////////

     var options = {
          series: [44, 55, 13, 43, 22],
          chart: {
          width: 450,
          type: 'pie',
        },
        labels: ['Team A', 'Team B', 'Team C', 'Team D', 'Team E'],
        responsive: [{
          breakpoint: 480,
          options: {
            chart: {
              width: 200
            },
            legend: {
              position: 'bottom'
            }
          }
        }]
        };

        var chart = new ApexCharts(document.querySelector("#chart1"), options);
        chart.render();




        // المحطط 
      //  var options = {
      //     series: [{
      //     name: 'العلوم الشرعية',
      //     data: [44, 55, 41, 37, 22, 43, 21]
      //   }, {
      //     name: ' اللغة العربية',
      //     data: [53, 32, 33, 52, 13, 43, 32]
      //   }, {
      //     name: 'الإقتصاد والمحاسبة',
      //     data: [12, 17, 11, 9, 15, 11, 20]
      //   }, {
      //     name: 'التاريخ',
      //     data: [9, 7, 5, 8, 6, 9, 4]
      //   }, {
      //     name: 'علم الحاسوب',
      //     data: [25, 12, 19, 32, 25, 24, 10]
      //   }],
      //     chart: {
      //     type: 'bar',
      //     height: 350,
      //     stacked: true,
      //   },
      //   plotOptions: {
      //     bar: {
      //       horizontal: true,
      //       dataLabels: {
      //         total: {
      //           enabled: true,
      //           offsetX: 0,
      //           style: {
      //             fontSize: '10px',
      //             fontWeight: 900
      //           }
      //         }
      //       }
      //     },
      //   },
      //   stroke: {
      //     width: 1,
      //     colors: ['#fff']
      //   },
      //   title: {
      //     text: 'Fiction Books Sales'
      //   },
      //   xaxis: {
      //     categories: ['السبت', 'الأحد', 'الإثنين', 'الثلاتاء', 'الأربعاء', 'الخميس', 'الجمعة'],
      //     labels: {
      //       formatter: function (val) {
      //         return val + "K"
      //       }
      //     }
      //   },
      //   yaxis: {
      //     title: {
      //       text: undefined
      //     },
      //   },
      //   tooltip: {
      //     y: {
      //       formatter: function (val) {
      //         return val 
      //       }
      //     }
      //   },
      //   fill: {
      //     opacity: 1
      //   },
      //   legend: {
      //     position: 'top',
      //     horizontalAlign: 'left',
      //     offsetX: 40
      //   },

      //    colors: ['#cf766b', '#d48686', '#ce9e9e', '#c2b0b0', '#c6c5c5']


      //   };

      //   var chart = new ApexCharts(document.querySelector("#chartt"), options);
      //   chart.render();
      
      
//       var options = {
//   series: [{
//     name: 'العلوم الشرعية',
//     data: [44, 55, 41, 37, 22, 43, 21]
//   }, {
//     name: 'اللغة العربية',
//     data: [53, 32, 33, 52, 13, 43, 32]
//   }, {
//     name: 'الإقتصاد والمحاسبة',
//     data: [12, 17, 11, 9, 15, 11, 20]
//   }, {
//     name: 'التاريخ',
//     data: [9, 7, 5, 8, 6, 9, 4]
//   }, {
//     name: 'علم الحاسب',
//     data: [25, 12, 19, 32, 25, 24, 10]
//   }],
//   chart: {
//     type: 'bar',
//     height: 350,
//     stacked: true,
//   },
//   plotOptions: {
//     bar: {
//       horizontal: true,
//       dataLabels: {
//         total: {
//           enabled: true,
//           offsetX: 0,
//           style: {
//             fontSize: '13px',
//             fontWeight: 900
//           }
//         }
//       }
//     },
//   },
//   stroke: {
//     width: 1,
//     colors: ['#fff']
//   },
//   title: {
//     text: 'مبيعات الكتب'
//   },
//   xaxis: {
//     categories: ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'],
//     labels: {
      



//       formatter: function (val) {
//         return val;
//       }
//     }
//   },
//   yaxis: {
//     title: {
//       text: undefined
//     },
//   },
//   tooltip: {
//     y: {
//       formatter: function (val) {
//         return val;
//       }
//     }
//   },
//   fill: {
//     type: 'gradient',
//     gradient: {
//       shade: 'light',
//       type: 'horizontal',
//       shadeIntensity: 0.5,
//       gradientToColors: ['#cf766b', '#d48686', '#ce9e9e', '#c2b0b0', '#c6c5c5'],
//       inverseColors: false,
//       opacityFrom: 0.9,
//       opacityTo: 0.5,
//       stops: [0, 100]
//     }
//   },
//   legend: {
//     position: 'top',
//     horizontalAlign: 'left',
//     offsetX: 40
//   },
//   colors: ['#cf766b', '#d48686', '#ce9e9e', '#c2b0b0', '#c6c5c5'] // الأساس للتدرج
// };

// var chart = new ApexCharts(document.querySelector("#chartt"), options);
// chart.render();

    

var options = {
  series: [{
    name: 'العلوم الشرعية',
    data: [44, 55, 41, 37, 22, 43, 21]
  }, {
    name: 'اللغة العربية',
    data: [53, 32, 33, 52, 13, 43, 32]
  }, {
    name: 'الإقتصاد والمحاسبة',
    data: [12, 17, 11, 9, 15, 11, 20]
  }, {
    name: 'التاريخ',
    data: [9, 7, 5, 8, 6, 9, 4]
  }, {
    name: 'علم الحاسب',
    data: [25, 12, 19, 32, 25, 24, 10]
  }],
  chart: {
    type: 'bar',
    height: 350,
    stacked: true,
  },
  plotOptions: {
    bar: {
      horizontal: true,
      dataLabels: {
        total: {
          enabled: true,
          offsetX: 0,
          style: {
            fontSize: '10px',   // حجم النصوص داخل الأعمدة
          
            fontFamily: 'Tahoma'
          }
        }
      }
    },
  },
  stroke: {
    width: 1,
    colors: ['#fff']
  },
  title: {
    text: '',
    style: {
      fontSize: '20px',   // حجم العنوان
      fontWeight: 'bold',
      fontFamily: 'Tahoma'
    }
  },
  xaxis: {
    categories: ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'],
    labels: {
      style: {
        fontSize: '10px'  // حجم النصوص على المحور X
      
        
      },
      formatter: function (val) {
        return val;
      }
    }
  },
  yaxis: {
    labels: {
      style: {
        fontSize: '11px',   // حجم النصوص على المحور Y
        fontWeight: 'bold',
        fontFamily: 'Tahoma'
      }
    }
  },
  tooltip: {
    y: {
      formatter: function (val) {
        return val;
      }
    }
  },
  dataLabels: {
    enabled: true,
    style: {
      fontSize: '13px',   // حجم النصوص داخل الأعمدة
      fontWeight: 'bold',
      fontFamily: 'Tahoma'
    }
  },
  fill: {
    type: 'gradient',
    gradient: {
      shade: 'light',
      type: 'horizontal',
      shadeIntensity: 0.5,
      gradientToColors: ['#cf766b', '#d48686', '#ce9e9e', '#c2b0b0', '#c6c5c5'],
      inverseColors: false,
      opacityFrom: 0.9,
      opacityTo: 0.5,
      stops: [0, 100]
    }
  },
  legend: {
    position: 'top',
    horizontalAlign: 'left',
    offsetX: 40,
    fontSize: '15px',   // حجم النصوص في وسيلة الإيضاح
    fontFamily: 'Tahoma'
  },
  colors: ['#cf766b', '#d48686', '#ce9e9e', '#c2b0b0', '#c6c5c5'] // الأساس للتدرج
};

var chart = new ApexCharts(document.querySelector("#chartt"), options);
chart.render();
