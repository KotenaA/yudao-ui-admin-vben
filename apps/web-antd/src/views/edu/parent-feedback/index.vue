<script lang="ts" setup>
import type { VxeTableGridOptions } from '#/adapter/vxe-table';
import type { EduParentFeedbackApi } from '#/api/edu/parent-feedback';

import { Page, useVbenModal } from '@vben/common-ui';
import { downloadFileFromBlobPart } from '@vben/utils';

import { message } from 'ant-design-vue';

import { ACTION_ICON, TableAction, useVbenVxeGrid } from '#/adapter/vxe-table';
import {
  copyFeedbackContent,
  deleteFeedback,
  exportFeedbackWord,
  getFeedbackPage,
} from '#/api/edu/parent-feedback';
import { $t } from '#/locales';

import { useGridColumns, useGridFormSchema } from './data';
import Form from './modules/form.vue';
import GenerateForm from './modules/generate-form.vue';

const [FormModal, formModalApi] = useVbenModal({
  connectedComponent: Form,
  destroyOnClose: true,
});

const [GenerateModal, generateModalApi] = useVbenModal({
  connectedComponent: GenerateForm,
  destroyOnClose: true,
});

function handleRefresh() {
  gridApi.query();
}

function handleGenerate() {
  generateModalApi.open();
}

function handleEdit(row: EduParentFeedbackApi.Feedback) {
  formModalApi.setData(row).open();
}

async function handleCopy(row: EduParentFeedbackApi.Feedback) {
  const content = await copyFeedbackContent(row.id!);
  await navigator.clipboard.writeText(content);
  message.success('已复制');
}

async function handleExport(row: EduParentFeedbackApi.Feedback) {
  const data = await exportFeedbackWord(row.id!);
  downloadFileFromBlobPart({ fileName: `${row.title}.doc`, source: data });
}

async function handleDelete(row: EduParentFeedbackApi.Feedback) {
  await deleteFeedback(row.id!);
  message.success($t('ui.actionMessage.deleteSuccess'));
  handleRefresh();
}

const [Grid, gridApi] = useVbenVxeGrid({
  formOptions: { schema: useGridFormSchema() },
  gridOptions: {
    columns: useGridColumns(),
    height: 'auto',
    proxyConfig: {
      ajax: {
        query: async ({ page }, formValues) =>
          await getFeedbackPage({
            pageNo: page.currentPage,
            pageSize: page.pageSize,
            ...formValues,
          }),
      },
    },
    rowConfig: { keyField: 'id', isHover: true },
    toolbarConfig: { refresh: true, search: true },
  } as VxeTableGridOptions<EduParentFeedbackApi.Feedback>,
});
</script>

<template>
  <Page auto-content-height>
    <FormModal @success="handleRefresh" />
    <GenerateModal @success="handleRefresh" />
    <Grid table-title="家长反馈">
      <template #toolbar-tools>
        <TableAction
          :actions="[
            {
              label: '生成反馈',
              type: 'primary',
              icon: ACTION_ICON.ADD,
              auth: ['edu:parent-feedback:generate'],
              onClick: handleGenerate,
            },
          ]"
        />
      </template>
      <template #actions="{ row }">
        <TableAction
          :actions="[
            {
              label: $t('common.edit'),
              type: 'link',
              icon: ACTION_ICON.EDIT,
              auth: ['edu:parent-feedback:update'],
              onClick: handleEdit.bind(null, row),
            },
            {
              label: '复制',
              type: 'link',
              auth: ['edu:parent-feedback:query'],
              onClick: handleCopy.bind(null, row),
            },
            {
              label: '导出',
              type: 'link',
              icon: ACTION_ICON.DOWNLOAD,
              auth: ['edu:parent-feedback:export'],
              onClick: handleExport.bind(null, row),
            },
            {
              label: $t('common.delete'),
              type: 'link',
              danger: true,
              icon: ACTION_ICON.DELETE,
              auth: ['edu:parent-feedback:delete'],
              popConfirm: {
                title: $t('ui.actionMessage.deleteConfirm', [row.title]),
                confirm: handleDelete.bind(null, row),
              },
            },
          ]"
        />
      </template>
    </Grid>
  </Page>
</template>
