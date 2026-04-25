<script lang="ts" setup>
import type { EduParentFeedbackApi } from '#/api/edu/parent-feedback';

import { useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { generateFeedback } from '#/api/edu/parent-feedback';

import { useGenerateFormSchema } from '../data';

const emit = defineEmits(['success']);

const [Form, formApi] = useVbenForm({
  commonConfig: { componentProps: { class: 'w-full' }, labelWidth: 90 },
  layout: 'horizontal',
  schema: useGenerateFormSchema(),
  showDefaultActions: false,
});

const [Modal, modalApi] = useVbenModal({
  async onConfirm() {
    const { valid } = await formApi.validate();
    if (!valid) return;
    modalApi.lock();
    try {
      const values =
        (await formApi.getValues()) as EduParentFeedbackApi.GenerateReq & {
          studentIds?: string;
        };
      const ids = values.studentIds
        ? values.studentIds
            .split(',')
            .map((item) => Number(item.trim()))
            .filter(Boolean)
        : undefined;
      const result = await generateFeedback({ ...values, studentIds: ids });
      await modalApi.close();
      emit('success');
      message.success(`已生成 ${result.length} 条反馈`);
    } finally {
      modalApi.unlock();
    }
  },
  async onOpenChange(isOpen: boolean) {
    if (isOpen) await formApi.resetForm();
  },
});
</script>

<template>
  <Modal title="生成家长反馈">
    <Form class="mx-4" />
  </Modal>
</template>
