<script lang="ts" setup>
import type { EduDailyReportApi } from '#/api/edu/daily-report';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { generateDailyReports } from '#/api/edu/daily-report';

import { useGenerateFormSchema } from '../data';

const emit = defineEmits(['success']);

const [Form, formApi] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-full',
    },
    labelWidth: 90,
  },
  layout: 'horizontal',
  schema: useGenerateFormSchema(),
  showDefaultActions: false,
});

const [Modal, modalApi] = useVbenModal({
  async onConfirm() {
    const { valid } = await formApi.validate();
    if (!valid) {
      return;
    }
    modalApi.lock();
    try {
      const count = await generateDailyReports(
        (await formApi.getValues()) as EduDailyReportApi.GenerateReq,
      );
      await modalApi.close();
      emit('success');
      message.success(`已生成 ${count} 条待填报记录`);
    } finally {
      modalApi.unlock();
    }
  },
  async onOpenChange(isOpen: boolean) {
    if (isOpen) {
      await formApi.resetForm();
    }
  },
});
</script>

<template>
  <Modal title="批量生成今日填报">
    <Form class="mx-4" />
  </Modal>
</template>
