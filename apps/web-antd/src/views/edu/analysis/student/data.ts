import type { VbenFormSchema } from '#/adapter/form';
import type { VxeTableGridOptions } from '#/adapter/vxe-table';

import { getRangePickerDefaultProps } from '#/utils';

export function useGridFormSchema(): VbenFormSchema[] {
  return [
    {
      fieldName: 'studentId',
      label: '学生编号',
      component: 'InputNumber',
      componentProps: {
        min: 1,
        placeholder: '请输入学生编号',
      },
    },
    {
      fieldName: 'classGroupId',
      label: '班级编号',
      component: 'InputNumber',
      componentProps: {
        min: 1,
        placeholder: '请输入班级编号',
      },
    },
    {
      fieldName: 'gradeId',
      label: '年级编号',
      component: 'InputNumber',
      componentProps: {
        min: 1,
        placeholder: '请输入年级编号',
      },
    },
    {
      fieldName: 'schoolId',
      label: '学校编号',
      component: 'InputNumber',
      componentProps: {
        min: 1,
        placeholder: '请输入学校编号',
      },
    },
    {
      fieldName: 'statDate',
      label: '统计日期',
      component: 'RangePicker',
      componentProps: {
        ...getRangePickerDefaultProps(),
        allowClear: true,
      },
    },
  ];
}

export function useDailyGridColumns(): VxeTableGridOptions['columns'] {
  return [
    { type: 'checkbox', width: 40 },
    { field: 'id', title: '编号', width: 90 },
    { field: 'statDate', title: '统计日期', minWidth: 120 },
    { field: 'studentName', title: '学生姓名', minWidth: 100 },
    { field: 'classGroupName', title: '班级', minWidth: 120 },
    { field: 'homeworkAvgDuration', title: '作业用时(分)', minWidth: 110 },
    { field: 'homeworkFirstCorrectRate', title: '正确率(%)', minWidth: 100 },
    { field: 'homeworkCompletionDegree', title: '完成度', minWidth: 80 },
    { field: 'studyFocusDegree', title: '专注度', minWidth: 80 },
    { field: 'studyPositivityDegree', title: '积极度', minWidth: 80 },
    { field: 'studyMasteryDegree', title: '掌握度', minWidth: 80 },
    { field: 'sportCompletionRate', title: '运动率(%)', minWidth: 100 },
    { field: 'mealNormalRate', title: '用餐率(%)', minWidth: 100 },
    { field: 'pickupExceptionCount', title: '接送异常', minWidth: 90 },
    { field: 'totalScore', title: '综合得分', minWidth: 100, sortable: true },
    {
      field: 'createTime',
      title: '创建时间',
      minWidth: 180,
      formatter: 'formatDateTime',
    },
  ];
}

export function useWeeklyGridColumns(): VxeTableGridOptions['columns'] {
  return [
    { type: 'checkbox', width: 40 },
    { field: 'id', title: '编号', width: 90 },
    { field: 'startDate', title: '开始日期', minWidth: 120 },
    { field: 'endDate', title: '结束日期', minWidth: 120 },
    { field: 'studentName', title: '学生姓名', minWidth: 100 },
    { field: 'classGroupName', title: '班级', minWidth: 120 },
    { field: 'homeworkAvgDuration', title: '作业用时(分)', minWidth: 110 },
    { field: 'homeworkFirstCorrectRate', title: '正确率(%)', minWidth: 100 },
    { field: 'homeworkCompletionDegree', title: '完成度', minWidth: 80 },
    { field: 'studyFocusDegree', title: '专注度', minWidth: 80 },
    { field: 'studyPositivityDegree', title: '积极度', minWidth: 80 },
    { field: 'studyMasteryDegree', title: '掌握度', minWidth: 80 },
    { field: 'sportCompletionRate', title: '运动率(%)', minWidth: 100 },
    { field: 'mealNormalRate', title: '用餐率(%)', minWidth: 100 },
    { field: 'pickupExceptionCount', title: '接送异常', minWidth: 90 },
    { field: 'totalScore', title: '综合得分', minWidth: 100, sortable: true },
    {
      field: 'createTime',
      title: '创建时间',
      minWidth: 180,
      formatter: 'formatDateTime',
    },
  ];
}

export function useMonthlyGridColumns(): VxeTableGridOptions['columns'] {
  return [
    { type: 'checkbox', width: 40 },
    { field: 'id', title: '编号', width: 90 },
    { field: 'statYear', title: '年份', minWidth: 90 },
    { field: 'statMonth', title: '月份', minWidth: 80 },
    { field: 'studentName', title: '学生姓名', minWidth: 100 },
    { field: 'classGroupName', title: '班级', minWidth: 120 },
    { field: 'homeworkAvgDuration', title: '作业用时(分)', minWidth: 110 },
    { field: 'homeworkFirstCorrectRate', title: '正确率(%)', minWidth: 100 },
    { field: 'homeworkCompletionDegree', title: '完成度', minWidth: 80 },
    { field: 'studyFocusDegree', title: '专注度', minWidth: 80 },
    { field: 'studyPositivityDegree', title: '积极度', minWidth: 80 },
    { field: 'studyMasteryDegree', title: '掌握度', minWidth: 80 },
    { field: 'sportCompletionRate', title: '运动率(%)', minWidth: 100 },
    { field: 'mealNormalRate', title: '用餐率(%)', minWidth: 100 },
    { field: 'pickupExceptionCount', title: '接送异常', minWidth: 90 },
    { field: 'totalScore', title: '综合得分', minWidth: 100, sortable: true },
    {
      field: 'createTime',
      title: '创建时间',
      minWidth: 180,
      formatter: 'formatDateTime',
    },
  ];
}
