<script lang="ts" setup>
import type { EduSopProcessApi } from '#/api/edu/sop';

import { computed, ref } from 'vue';

import { useVbenModal } from '@vben/common-ui';

import { message, Table } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import {
  createSopProcess,
  getSopProcess,
  updateSopProcess,
} from '#/api/edu/sop';
import { $t } from '#/locales';

import { useFormSchema } from '../data';

const emit = defineEmits(['success']);
const formData = ref<EduSopProcessApi.SopProcess>();
const steps = ref<EduSopProcessApi.SopStepItem[]>([]);

const getTitle = computed(() =>
  formData.value?.id
    ? $t('ui.actionTitle.edit', ['SOP 流程'])
    : $t('ui.actionTitle.create', ['SOP 流程']),
);

const [Form, formApi] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-full',
    },
    formItemClass: 'col-span-1',
    labelWidth: 90,
  },
  layout: 'horizontal',
  schema: useFormSchema(),
  showDefaultActions: false,
});

const stepColumns = [
  { dataIndex: 'sort', title: '排序', width: 70 },
  { dataIndex: 'name', title: '步骤名称', width: 140 },
  { dataIndex: 'description', title: '说明', width: 180, ellipsis: true },
  { dataIndex: 'role', title: '角色', width: 100 },
  { dataIndex: 'required', title: '必做', width: 70 },
  { dataIndex: 'checkStandard', title: '检查标准', width: 150, ellipsis: true },
  { dataIndex: 'action', title: '操作', width: 120 },
];

const editingStep = ref<Partial<EduSopProcessApi.SopStepItem>>({});
const editingIndex = ref<number>(-1);
const showStepForm = ref(false);

function handleAddStep() {
  editingIndex.value = -1;
  editingStep.value = {
    sort: steps.value.length + 1,
    required: true,
  };
  showStepForm.value = true;
}

function handleEditStep(index: number) {
  editingIndex.value = index;
  editingStep.value = { ...steps.value[index] };
  showStepForm.value = true;
}

function handleSaveStep() {
  if (!editingStep.value.name) {
    message.warning('步骤名称不能为空');
    return;
  }
  if (editingStep.value.sort === undefined || editingStep.value.sort === null) {
    message.warning('排序不能为空');
    return;
  }
  if (editingIndex.value >= 0) {
    steps.value[editingIndex.value] =
      editingStep.value as EduSopProcessApi.SopStepItem;
  } else {
    steps.value.push(editingStep.value as EduSopProcessApi.SopStepItem);
  }
  // 重新排序
  steps.value.sort((a, b) => a.sort - b.sort);
  showStepForm.value = false;
}

function handleDeleteStep(index: number) {
  steps.value.splice(index, 1);
}

function handleMoveStep(index: number, direction: number) {
  const newIndex = index + direction;
  if (newIndex < 0 || newIndex >= steps.value.length) {
    return;
  }
  const temp: EduSopProcessApi.SopStepItem = steps.value[index]!;
  steps.value[index] = steps.value[newIndex]!;
  steps.value[newIndex] = temp;
  // 更新 sort
  steps.value.forEach((step, i) => {
    step.sort = i + 1;
  });
}

const [Modal, modalApi] = useVbenModal({
  async onConfirm() {
    const { valid } = await formApi.validate();
    if (!valid) {
      return;
    }
    modalApi.lock();
    const data = (await formApi.getValues()) as EduSopProcessApi.SopProcess;
    data.steps = steps.value;
    try {
      await (formData.value?.id
        ? updateSopProcess(data)
        : createSopProcess(data));
      await modalApi.close();
      emit('success');
      message.success($t('ui.actionMessage.operationSuccess'));
    } finally {
      modalApi.unlock();
    }
  },
  async onOpenChange(isOpen: boolean) {
    if (!isOpen) {
      formData.value = undefined;
      steps.value = [];
      return;
    }
    const data = modalApi.getData<EduSopProcessApi.SopProcess>();
    if (!data?.id) {
      return;
    }
    modalApi.lock();
    try {
      formData.value = await getSopProcess(data.id);
      await formApi.setValues(formData.value);
      steps.value = formData.value.steps || [];
    } finally {
      modalApi.unlock();
    }
  },
});
</script>

<template>
  <Modal :title="getTitle">
    <Form class="mx-4" />
    <div class="mx-4 mt-4">
      <div class="mb-2 flex items-center justify-between">
        <span class="font-medium">步骤列表</span>
        <a-button type="primary" size="small" @click="handleAddStep">
          添加步骤
        </a-button>
      </div>
      <Table
        :columns="stepColumns"
        :data-source="steps"
        :pagination="false"
        size="small"
        bordered
      >
        <template #bodyCell="{ column, record, index }">
          <template v-if="column.dataIndex === 'required'">
            <span>{{ record.required ? '是' : '否' }}</span>
          </template>
          <template v-if="column.dataIndex === 'action'">
            <div class="flex gap-1">
              <a-button
                type="link"
                size="small"
                @click="handleMoveStep(index, -1)"
                :disabled="index === 0"
              >
                上移
              </a-button>
              <a-button
                type="link"
                size="small"
                @click="handleMoveStep(index, 1)"
                :disabled="index === steps.length - 1"
              >
                下移
              </a-button>
              <a-button type="link" size="small" @click="handleEditStep(index)">
                编辑
              </a-button>
              <a-button
                type="link"
                danger
                size="small"
                @click="handleDeleteStep(index)"
              >
                删除
              </a-button>
            </div>
          </template>
        </template>
      </Table>
    </div>

    <!-- 步骤编辑弹窗 -->
    <a-modal
      v-model:open="showStepForm"
      title="编辑步骤"
      @ok="handleSaveStep"
      width="500px"
    >
      <a-form layout="vertical">
        <a-form-item label="排序" required>
          <a-input-number
            v-model:value="editingStep.sort"
            class="w-full"
            :min="1"
          />
        </a-form-item>
        <a-form-item label="步骤名称" required>
          <a-input
            v-model:value="editingStep.name"
            placeholder="请输入步骤名称"
          />
        </a-form-item>
        <a-form-item label="步骤说明">
          <a-textarea
            v-model:value="editingStep.description"
            :rows="2"
            placeholder="请输入步骤说明"
          />
        </a-form-item>
        <a-form-item label="责任角色">
          <a-input-number
            v-model:value="editingStep.role"
            class="w-full"
            :min="1"
            placeholder="请输入角色编号"
          />
        </a-form-item>
        <a-form-item label="是否必做">
          <a-switch v-model:checked="editingStep.required" />
        </a-form-item>
        <a-form-item label="检查标准">
          <a-textarea
            v-model:value="editingStep.checkStandard"
            :rows="2"
            placeholder="请输入检查标准"
          />
        </a-form-item>
        <a-form-item label="备注">
          <a-textarea
            v-model:value="editingStep.remark"
            :rows="2"
            placeholder="请输入备注"
          />
        </a-form-item>
      </a-form>
    </a-modal>
  </Modal>
</template>
