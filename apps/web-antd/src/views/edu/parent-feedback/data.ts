import type { VbenFormSchema } from '#/adapter/form';
import type { VxeTableGridOptions } from '#/adapter/vxe-table';

import { DICT_TYPE } from '@vben/constants';
import { getDictOptions } from '@vben/hooks';

import { getRangePickerDefaultProps } from '#/utils';

export function useGridFormSchema(): VbenFormSchema[] {
  return [
    {
      fieldName: 'feedbackType',
      label: '反馈类型',
      component: 'Select',
      componentProps: {
        allowClear: true,
        options: getDictOptions(DICT_TYPE.EDU_FEEDBACK_TYPE, 'number'),
      },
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
      fieldName: 'status',
      label: '状态',
      component: 'Select',
      componentProps: {
        allowClear: true,
        options: getDictOptions(DICT_TYPE.EDU_PARENT_FEEDBACK_STATUS, 'number'),
      },
    },
    {
      fieldName: 'createTime',
      label: '创建时间',
      component: 'RangePicker',
      componentProps: { ...getRangePickerDefaultProps(), allowClear: true },
    },
  ];
}

export function useGenerateFormSchema(): VbenFormSchema[] {
  return [
    {
      fieldName: 'feedbackType',
      label: '反馈类型',
      component: 'Select',
      componentProps: {
        options: getDictOptions(DICT_TYPE.EDU_FEEDBACK_TYPE, 'number'),
      },
      rules: 'required',
    },
    {
      fieldName: 'classGroupId',
      label: '班级编号',
      component: 'InputNumber',
      componentProps: { min: 1 },
    },
    {
      fieldName: 'studentIds',
      label: '学生编号',
      component: 'Input',
      componentProps: { placeholder: '多个学生编号用英文逗号分隔' },
    },
    {
      fieldName: 'startDate',
      label: '开始日期',
      component: 'DatePicker',
      componentProps: { valueFormat: 'YYYY-MM-DD' },
      rules: 'required',
    },
    {
      fieldName: 'endDate',
      label: '结束日期',
      component: 'DatePicker',
      componentProps: { valueFormat: 'YYYY-MM-DD' },
    },
    {
      fieldName: 'templateId',
      label: '模板编号',
      component: 'InputNumber',
      componentProps: { min: 1 },
    },
    {
      fieldName: 'teacherUserId',
      label: '老师用户',
      component: 'InputNumber',
      componentProps: { min: 1 },
    },
  ];
}

export function useFormSchema(): VbenFormSchema[] {
  return [
    {
      component: 'Input',
      fieldName: 'id',
      dependencies: { triggerFields: [''], show: () => false },
    },
    {
      fieldName: 'title',
      label: '标题',
      component: 'Input',
      rules: 'required',
    },
    {
      fieldName: 'status',
      label: '状态',
      component: 'Select',
      componentProps: {
        options: getDictOptions(DICT_TYPE.EDU_PARENT_FEEDBACK_STATUS, 'number'),
      },
    },
    {
      fieldName: 'content',
      label: '反馈内容',
      component: 'Textarea',
      componentProps: { rows: 10 },
      formItemClass: 'col-span-2',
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
    { field: 'id', title: '编号', width: 90 },
    {
      field: 'feedbackType',
      title: '类型',
      minWidth: 90,
      cellRender: {
        name: 'CellDict',
        props: { type: DICT_TYPE.EDU_FEEDBACK_TYPE },
      },
    },
    { field: 'studentId', title: '学生编号', minWidth: 100 },
    { field: 'classGroupId', title: '班级编号', minWidth: 100 },
    { field: 'title', title: '标题', minWidth: 220 },
    { field: 'startDate', title: '开始日期', minWidth: 110 },
    { field: 'endDate', title: '结束日期', minWidth: 110 },
    {
      field: 'status',
      title: '状态',
      minWidth: 90,
      cellRender: {
        name: 'CellDict',
        props: { type: DICT_TYPE.EDU_PARENT_FEEDBACK_STATUS },
      },
    },
    {
      field: 'generateTime',
      title: '生成时间',
      minWidth: 180,
      formatter: 'formatDateTime',
    },
    {
      title: '操作',
      width: 240,
      fixed: 'right',
      slots: { default: 'actions' },
    },
  ];
}
