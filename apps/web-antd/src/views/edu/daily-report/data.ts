import type { VbenFormSchema } from '#/adapter/form';
import type { VxeTableGridOptions } from '#/adapter/vxe-table';

import { DICT_TYPE } from '@vben/constants';
import { getDictOptions } from '@vben/hooks';

import { getRangePickerDefaultProps } from '#/utils';

export function useGridFormSchema(): VbenFormSchema[] {
  return [
    {
      fieldName: 'reportDate',
      label: '填报日期',
      component: 'DatePicker',
      componentProps: {
        allowClear: true,
        valueFormat: 'YYYY-MM-DD',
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
      fieldName: 'studentId',
      label: '学生编号',
      component: 'InputNumber',
      componentProps: {
        min: 1,
        placeholder: '请输入学生编号',
      },
    },
    {
      fieldName: 'status',
      label: '状态',
      component: 'Select',
      componentProps: {
        allowClear: true,
        options: getDictOptions(DICT_TYPE.EDU_DAILY_REPORT_STATUS, 'number'),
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
      fieldName: 'reportDate',
      label: '填报日期',
      component: 'DatePicker',
      componentProps: {
        valueFormat: 'YYYY-MM-DD',
      },
      rules: 'required',
    },
    {
      fieldName: 'studentId',
      label: '学生编号',
      component: 'InputNumber',
      componentProps: { min: 1 },
      rules: 'required',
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
      fieldName: 'classGroupId',
      label: '班级编号',
      component: 'InputNumber',
      componentProps: { min: 1 },
      rules: 'required',
    },
    {
      fieldName: 'teacherUserId',
      label: '教师用户',
      component: 'InputNumber',
      componentProps: { min: 1 },
    },
    {
      fieldName: 'teacherComment',
      label: '老师总评',
      component: 'Textarea',
      formItemClass: 'col-span-2',
    },
    {
      fieldName: 'remark',
      label: '备注',
      component: 'Textarea',
      formItemClass: 'col-span-2',
    },
  ];
}

export function useGenerateFormSchema(): VbenFormSchema[] {
  return [
    {
      fieldName: 'reportDate',
      label: '填报日期',
      component: 'DatePicker',
      componentProps: {
        valueFormat: 'YYYY-MM-DD',
      },
      rules: 'required',
    },
    {
      fieldName: 'classGroupId',
      label: '班级编号',
      component: 'InputNumber',
      componentProps: { min: 1 },
      rules: 'required',
    },
    {
      fieldName: 'teacherUserId',
      label: '教师用户',
      component: 'InputNumber',
      componentProps: { min: 1 },
    },
  ];
}

export function useReturnFormSchema(): VbenFormSchema[] {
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
      fieldName: 'returnReason',
      label: '退回原因',
      component: 'Textarea',
      rules: 'required',
    },
  ];
}

export function useGridColumns(): VxeTableGridOptions['columns'] {
  return [
    { type: 'checkbox', width: 40 },
    { field: 'id', title: '编号', width: 90 },
    { field: 'reportDate', title: '填报日期', minWidth: 120 },
    { field: 'studentId', title: '学生编号', minWidth: 100 },
    { field: 'classGroupId', title: '班级编号', minWidth: 100 },
    { field: 'teacherUserId', title: '教师用户', minWidth: 100 },
    {
      field: 'status',
      title: '状态',
      minWidth: 100,
      cellRender: {
        name: 'CellDict',
        props: { type: DICT_TYPE.EDU_DAILY_REPORT_STATUS },
      },
    },
    {
      field: 'submitTime',
      title: '提交时间',
      minWidth: 180,
      formatter: 'formatDateTime',
    },
    { field: 'teacherComment', title: '老师总评', minWidth: 220 },
    {
      field: 'createTime',
      title: '创建时间',
      minWidth: 180,
      formatter: 'formatDateTime',
    },
    {
      title: '操作',
      width: 230,
      fixed: 'right',
      slots: { default: 'actions' },
    },
  ];
}
