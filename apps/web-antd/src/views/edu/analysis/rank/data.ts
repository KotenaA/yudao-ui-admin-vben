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
      fieldName: 'orderBy',
      label: '排序字段',
      component: 'Select',
      componentProps: {
        options: [
          { label: '综合得分', value: 'total_score' },
          { label: '正确率', value: 'homework_first_correct_rate' },
          { label: '专注度', value: 'study_focus_degree' },
          { label: '运动率', value: 'sport_completion_rate' },
        ],
        placeholder: '请选择排序字段',
      },
    },
    {
      fieldName: 'topN',
      label: '取前N名',
      component: 'InputNumber',
      componentProps: {
        min: 1,
        max: 100,
        placeholder: '默认全部',
      },
    },
  ];
}

export function useGridColumns(): VxeTableGridOptions['columns'] {
  return [
    { type: 'seq', title: '排名', width: 80 },
    { field: 'studentName', title: '学生姓名', minWidth: 120 },
    { field: 'classGroupName', title: '班级', minWidth: 120 },
    {
      field: 'totalScore',
      title: '综合得分',
      minWidth: 100,
      sortable: true,
    },
    {
      field: 'homeworkFirstCorrectRate',
      title: '正确率(%)',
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
  ];
}
