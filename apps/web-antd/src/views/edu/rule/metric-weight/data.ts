import type { VbenFormSchema } from '#/adapter/form';
import type { VxeTableGridOptions } from '#/adapter/vxe-table';

import { DICT_TYPE } from '@vben/constants';
import { getDictOptions } from '@vben/hooks';

export function useGridFormSchema(): VbenFormSchema[] {
  return [
    {
      fieldName: 'scoreRuleId',
      label: '评分规则编号',
      component: 'InputNumber',
      componentProps: {
        min: 1,
        placeholder: '请输入评分规则编号',
      },
    },
    {
      fieldName: 'metricType',
      label: '指标类型',
      component: 'Select',
      componentProps: {
        allowClear: true,
        options: getDictOptions(DICT_TYPE.EDU_METRIC_TYPE, 'number'),
        placeholder: '请选择指标类型',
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
      fieldName: 'scoreRuleId',
      label: '评分规则',
      component: 'InputNumber',
      componentProps: { min: 1 },
      rules: 'required',
    },
    {
      fieldName: 'metricType',
      label: '指标类型',
      component: 'Select',
      componentProps: {
        options: getDictOptions(DICT_TYPE.EDU_METRIC_TYPE, 'number'),
      },
      rules: 'required',
    },
    {
      fieldName: 'weight',
      label: '权重(%)',
      component: 'InputNumber',
      componentProps: { min: 0, max: 100, precision: 2 },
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
    { field: 'scoreRuleId', title: '评分规则编号', width: 120 },
    {
      field: 'metricType',
      title: '指标类型',
      minWidth: 120,
      cellRender: {
        name: 'CellDict',
        props: { type: DICT_TYPE.EDU_METRIC_TYPE },
      },
    },
    { field: 'weight', title: '权重(%)', minWidth: 100 },
    { field: 'remark', title: '备注', minWidth: 200 },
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
