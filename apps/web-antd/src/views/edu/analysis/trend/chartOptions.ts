export function getTrendChartOptions(data: any): any {
  const {
    dateList = [],
    homeworkAvgDurationList = [],
    homeworkFirstCorrectRateList = [],
    homeworkCompletionDegreeList = [],
    studyFocusDegreeList = [],
    studyPositivityDegreeList = [],
    studyMasteryDegreeList = [],
    sportCompletionRateList = [],
    mealNormalRateList = [],
    totalScoreList = [],
  } = data;

  return {
    tooltip: {
      trigger: 'axis',
    },
    legend: {
      data: [
        '作业用时',
        '正确率',
        '完成度',
        '专注度',
        '积极度',
        '掌握度',
        '运动率',
        '用餐率',
        '综合得分',
      ],
      top: 10,
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true,
    },
    toolbox: {
      feature: {
        saveAsImage: { show: true, name: '学情趋势分析' },
      },
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: dateList,
    },
    yAxis: {
      type: 'value',
      name: '分值',
    },
    series: [
      {
        name: '作业用时',
        type: 'line',
        data: homeworkAvgDurationList,
        smooth: true,
      },
      {
        name: '正确率',
        type: 'line',
        data: homeworkFirstCorrectRateList,
        smooth: true,
      },
      {
        name: '完成度',
        type: 'line',
        data: homeworkCompletionDegreeList,
        smooth: true,
      },
      {
        name: '专注度',
        type: 'line',
        data: studyFocusDegreeList,
        smooth: true,
      },
      {
        name: '积极度',
        type: 'line',
        data: studyPositivityDegreeList,
        smooth: true,
      },
      {
        name: '掌握度',
        type: 'line',
        data: studyMasteryDegreeList,
        smooth: true,
      },
      {
        name: '运动率',
        type: 'line',
        data: sportCompletionRateList,
        smooth: true,
      },
      {
        name: '用餐率',
        type: 'line',
        data: mealNormalRateList,
        smooth: true,
      },
      {
        name: '综合得分',
        type: 'line',
        data: totalScoreList,
        smooth: true,
        lineStyle: {
          width: 3,
        },
      },
    ],
  };
}
