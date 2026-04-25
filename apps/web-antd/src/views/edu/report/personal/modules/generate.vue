<script lang="ts" setup>
import type { EduLearningReportApi } from '#/api/edu/report';

import { computed, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { generateLearningReports } from '#/api/edu/report';

const emit = defineEmits(['success']);
const formData = ref<Partial<EduLearningReportApi.GenerateReq>>();
const getTitle = computed(() => '批量生成学情报告');

const [Form, formApi] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-full',
    },
    formItemClass: 'col-span-1',
    labelWidth: 90,
  },
  layout: 'horizontal',
  schema: [
    {
      fieldName: 'reportType',
      label: '报告类型',
      component: 'Select',
      componentProps: {
        options: [
          { label: '周报', value: 1 },
          { label: '月报', value: 2 },
          { label: '季报', value: 3 },
        ],
      },
      rules: 'required',
    },
    {
      fieldName: 'classGroupId',
      label: '班级编号',
      component: 'InputNumber',
      componentProps: { min: 1, placeholder: '按班级生成，留空按学生' },
    },
    {
      fieldName: 'studentIds',
      label: '学生编号',
      component: 'Input',
      componentProps: {
        placeholder: '多个用逗号分隔，如: 1,2,3',
      },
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
      fieldName: 'templateId',
      label: '模板编号',
      component: 'InputNumber',
      componentProps: { min: 1, placeholder: '留空使用默认模板' },
    },
  ],
  showDefaultActions: false,
});

const [Modal, modalApi] = useVbenModal({
  async onConfirm() {
    const { valid } = await formApi.validate();
    if (!valid) {
      return;
    }
    modalApi.lock();
    const data =
      (await formApi.getValues()) as EduLearningReportApi.GenerateReq;
    // 解析学生编号
    if (data.studentIds && typeof data.studentIds === 'string') {
      const ids = data.studentIds
        .split(',')
        .map((id) => Number(id.trim()))
        .filter((id) => !Number.isNaN(id));
      (data as any).studentIds = ids.length > 0 ? ids : undefined;
    }
    try {
      const count = await generateLearningReports(data);
      await modalApi.close();
      emit('success');
      message.success(`成功生成 ${count} 份报告`);
    } finally {
      modalApi.unlock();
    }
  },
  async onOpenChange(isOpen: boolean) {
    if (!isOpen) {
      formData.value = undefined;
      return;
    }
    const data = modalApi.getData<Partial<EduLearningReportApi.GenerateReq>>();
    if (data) {
      formData.value = data;
      await formApi.setValues(data);
    }
  },
});
</script>

<template>
  <Modal :title="getTitle">
    <Form class="mx-4" />
  </Modal>
</template>
