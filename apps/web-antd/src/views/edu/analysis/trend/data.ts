import type { VbenFormSchema } from '#/adapter/form';

import { getRangePickerDefaultProps } from '#/utils';

export const statDimensionOptions = [
  { label: '按日', value: 1 },
  { label: '按周', value: 2 },
  { label: '按月', value: 3 },
];

export function useFormSchema(): VbenFormSchema[] {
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
      fieldName: 'dateRange',
      label: '时间范围',
      component: 'RangePicker',
      componentProps: {
        ...getRangePickerDefaultProps(),
        allowClear: true,
      },
      rules: 'required',
    },
    {
      fieldName: 'statDimension',
      label: '统计维度',
      component: 'Select',
      componentProps: {
        options: statDimensionOptions,
        placeholder: '请选择统计维度',
      },
      rules: 'required',
    },
  ];
}
