import type { VbenFormSchema } from '#/adapter/form';
import type { VxeTableGridOptions } from '#/adapter/vxe-table';

import { DICT_TYPE } from '@vben/constants';
import { getDictOptions } from '@vben/hooks';

import { getRangePickerDefaultProps } from '#/utils';

export function useGridFormSchema(): VbenFormSchema[] {
  return [
    {
      fieldName: 'title',
      label: '报告标题',
      component: 'Input',
      componentProps: {
        allowClear: true,
        placeholder: '请输入报告标题',
      },
    },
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
      fieldName: 'reportType',
      label: '报告类型',
      component: 'Select',
      componentProps: {
        allowClear: true,
        options: getDictOptions(DICT_TYPE.EDU_LEARNING_REPORT_TYPE, 'number'),
        placeholder: '请选择报告类型',
      },
    },
    {
      fieldName: 'status',
      label: '状态',
      component: 'Select',
      componentProps: {
        allowClear: true,
        options: getDictOptions(DICT_TYPE.EDU_LEARNING_REPORT_STATUS, 'number'),
        placeholder: '请选择状态',
      },
    },
    {
      fieldName: 'createTime',
      label: '创建时间',
      component: 'RangePicker',
      componentProps: {
        ...getRangePickerDefaultProps(),
        allowClear: true,
      },
    },
  ];
}

export function useFormSchema(): VbenFormSchema[] {
  return [
    {
      component: 'Input',
      fieldName: 'id',
      dependencies: {
        triggerFields: [''],
        show: () => false,
      },
    },
    {
      fieldName: 'reportType',
      label: '报告类型',
      component: 'Select',
      componentProps: {
        options: getDictOptions(DICT_TYPE.EDU_LEARNING_REPORT_TYPE, 'number'),
      },
      rules: 'required',
    },
    {
      fieldName: 'studentId',
      label: '学生编号',
      component: 'InputNumber',
      componentProps: { min: 1 },
    },
    {
      fieldName: 'classGroupId',
      label: '班级编号',
      component: 'InputNumber',
      componentProps: { min: 1 },
    },
    {
      fieldName: 'schoolId',
      label: '学校编号',
      component: 'InputNumber',
      componentProps: { min: 1 },
      rules: 'required',
    },
    {
      fieldName: 'gradeId',
      label: '年级编号',
      component: 'InputNumber',
      componentProps: { min: 1 },
      rules: 'required',
    },
    {
      fieldName: 'startDate',
      label: '开始日期',
      component: 'DatePicker',
      componentProps: {
        valueFormat: 'YYYY-MM-DD',
      },
      rules: 'required',
    },
    {
      fieldName: 'endDate',
      label: '结束日期',
      component: 'DatePicker',
      componentProps: {
        valueFormat: 'YYYY-MM-DD',
      },
      rules: 'required',
    },
    {
      fieldName: 'title',
      label: '报告标题',
      component: 'Input',
      rules: 'required',
    },
    {
      fieldName: 'content',
      label: '报告内容',
      component: 'Textarea',
      componentProps: {
        rows: 10,
      },
      formItemClass: 'col-span-2',
    },
    {
      fieldName: 'status',
      label: '状态',
      component: 'Select',
      componentProps: {
        options: getDictOptions(DICT_TYPE.EDU_LEARNING_REPORT_STATUS, 'number'),
      },
      rules: 'required',
    },
    {
      fieldName: 'remark',
      label: '备注',
      component: 'Textarea',
      formItemClass: 'col-span-2',
    },
  ];
}

export function useGridColumns(): VxeTableGridOptions['columns'] {
  return [
    { type: 'checkbox', width: 40 },
    { field: 'id', title: '编号', width: 90 },
    { field: 'title', title: '报告标题', minWidth: 200 },
    { field: 'studentName', title: '学生姓名', minWidth: 100 },
    { field: 'classGroupName', title: '班级', minWidth: 120 },
    {
      field: 'reportType',
      title: '报告类型',
      minWidth: 100,
      cellRender: {
        name: 'CellDict',
        props: { type: DICT_TYPE.EDU_LEARNING_REPORT_TYPE },
      },
    },
    { field: 'totalScore', title: '综合得分', minWidth: 100 },
    {
      field: 'status',
      title: '状态',
      minWidth: 100,
      cellRender: {
        name: 'CellDict',
        props: { type: DICT_TYPE.EDU_LEARNING_REPORT_STATUS },
      },
    },
    { field: 'startDate', title: '开始日期', minWidth: 120 },
    { field: 'endDate', title: '结束日期', minWidth: 120 },
    {
      field: 'createTime',
      title: '创建时间',
      minWidth: 180,
      formatter: 'formatDateTime',
    },
    {
      title: '操作',
      width: 160,
      fixed: 'right',
      slots: { default: 'actions' },
    },
  ];
}
