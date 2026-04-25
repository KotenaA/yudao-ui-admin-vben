<script lang="ts" setup>
import type { EduDailyReportApi } from '#/api/edu/daily-report';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { returnDailyReport } from '#/api/edu/daily-report';

import { useReturnFormSchema } from '../data';

const emit = defineEmits(['success']);

const [Form, formApi] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-full',
    },
    labelWidth: 90,
  },
  layout: 'horizontal',
  schema: useReturnFormSchema(),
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
      await returnDailyReport(
        (await formApi.getValues()) as EduDailyReportApi.ReturnReq,
      );
      await modalApi.close();
      emit('success');
      message.success('已退回');
    } finally {
      modalApi.unlock();
    }
  },
  async onOpenChange(isOpen: boolean) {
    if (!isOpen) {
      return;
    }
    await formApi.setValues(modalApi.getData<EduDailyReportApi.ReturnReq>());
  },
});
</script>

<template>
  <Modal title="退回每日填报">
    <Form class="mx-4" />
  </Modal>
</template>
