import type { VbenFormSchema } from '#/adapter/form';
import type { VxeTableGridOptions } from '#/adapter/vxe-table';

export function useFormSchema(): VbenFormSchema[] {
  return [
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
      component: 'DatePicker',
      componentProps: {
        valueFormat: 'YYYY-MM-DD',
        placeholder: '请选择统计日期',
      },
      rules: 'required',
    },
    {
      fieldName: 'scoreThreshold',
      label: '分数阈值',
      component: 'InputNumber',
      componentProps: {
        min: 0,
        max: 100,
        placeholder: '低于此分数触发预警',
      },
    },
    {
      fieldName: 'warningType',
      label: '预警类型',
      component: 'Select',
      componentProps: {
        options: [
          { label: '全部', value: 0 },
          { label: '低分预警', value: 1 },
          { label: '作业异常', value: 2 },
          { label: '专注度异常', value: 3 },
          { label: '运动异常', value: 4 },
          { label: '接送异常', value: 5 },
        ],
        placeholder: '请选择预警类型',
      },
    },
  ];
}

export function useGridColumns(): VxeTableGridOptions['columns'] {
  return [
    { type: 'seq', title: '序号', width: 80 },
    { field: 'studentName', title: '学生姓名', minWidth: 120 },
    { field: 'classGroupName', title: '班级', minWidth: 120 },
    {
      field: 'totalScore',
      title: '综合得分',
      minWidth: 100,
    },
    {
      field: 'homeworkCompletionDegree',
      title: '作业完成度',
      minWidth: 100,
    },
    {
      field: 'studyFocusDegree',
      title: '专注度',
      minWidth: 100,
    },
    {
      field: 'sportCompletionRate',
      title: '运动率(%)',
      minWidth: 100,
    },
    {
      field: 'pickupExceptionCount',
      title: '接送异常',
      minWidth: 100,
    },
    {
      field: 'warningType',
      title: '预警类型',
      minWidth: 120,
    },
    {
      field: 'warningDesc',
      title: '预警说明',
      minWidth: 200,
    },
  ];
}
