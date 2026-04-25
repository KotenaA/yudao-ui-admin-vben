<script lang="ts" setup>
import type { VxeTableGridOptions } from '#/adapter/vxe-table';
import type { EduDailyReportApi } from '#/api/edu/daily-report';

import { Page, useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { ACTION_ICON, TableAction, useVbenVxeGrid } from '#/adapter/vxe-table';
import {
  deleteDailyReport,
  getDailyReportPage,
  submitDailyReport,
} from '#/api/edu/daily-report';
import { $t } from '#/locales';

import { useGridColumns, useGridFormSchema } from './data';
import Form from './modules/form.vue';
import GenerateForm from './modules/generate-form.vue';
import ReturnForm from './modules/return-form.vue';

const [FormModal, formModalApi] = useVbenModal({
  connectedComponent: Form,
  destroyOnClose: true,
});

const [GenerateModal, generateModalApi] = useVbenModal({
  connectedComponent: GenerateForm,
  destroyOnClose: true,
});

const [ReturnModal, returnModalApi] = useVbenModal({
  connectedComponent: ReturnForm,
  destroyOnClose: true,
});

function handleRefresh() {
  gridApi.query();
}

function handleCreate() {
  formModalApi.setData(null).open();
}

function handleGenerate() {
  generateModalApi.open();
}

function handleEdit(row: EduDailyReportApi.DailyReport) {
  formModalApi.setData(row).open();
}

function handleReturn(row: EduDailyReportApi.DailyReport) {
  returnModalApi.setData({ id: row.id }).open();
}

async function handleSubmit(row: EduDailyReportApi.DailyReport) {
  await submitDailyReport(row.id!);
  message.success('已提交');
  handleRefresh();
}

async function handleDelete(row: EduDailyReportApi.DailyReport) {
  const hideLoading = message.loading({
    content: $t('ui.actionMessage.deleting', [row.id]),
    duration: 0,
  });
  try {
    await deleteDailyReport(row.id!);
    message.success($t('ui.actionMessage.deleteSuccess'));
    handleRefresh();
  } finally {
    hideLoading();
  }
}

const [Grid, gridApi] = useVbenVxeGrid({
  formOptions: {
    schema: useGridFormSchema(),
  },
  gridOptions: {
    columns: useGridColumns(),
    height: 'auto',
    keepSource: true,
    proxyConfig: {
      ajax: {
        query: async ({ page }, formValues) => {
          return await getDailyReportPage({
            pageNo: page.currentPage,
            pageSize: page.pageSize,
            ...formValues,
          });
        },
      },
    },
    rowConfig: {
      keyField: 'id',
      isHover: true,
    },
    toolbarConfig: {
      refresh: true,
      search: true,
    },
  } as VxeTableGridOptions<EduDailyReportApi.DailyReport>,
});
</script>

<template>
  <Page auto-content-height>
    <FormModal @success="handleRefresh" />
    <GenerateModal @success="handleRefresh" />
    <ReturnModal @success="handleRefresh" />
    <Grid table-title="每日填报">
      <template #toolbar-tools>
        <TableAction
          :actions="[
            {
              label: '新增草稿',
              type: 'primary',
              icon: ACTION_ICON.ADD,
              auth: ['edu:daily-report:create'],
              onClick: handleCreate,
            },
            {
              label: '批量生成',
              type: 'primary',
              icon: ACTION_ICON.ADD,
              auth: ['edu:daily-report:generate'],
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
              auth: ['edu:daily-report:update'],
              onClick: handleEdit.bind(null, row),
            },
            {
              label: '提交',
              type: 'link',
              auth: ['edu:daily-report:submit'],
              popConfirm: {
                title: '确认提交该填报？',
                confirm: handleSubmit.bind(null, row),
              },
            },
            {
              label: '退回',
              type: 'link',
              auth: ['edu:daily-report:return'],
              onClick: handleReturn.bind(null, row),
            },
            {
              label: $t('common.delete'),
              type: 'link',
              danger: true,
              icon: ACTION_ICON.DELETE,
              auth: ['edu:daily-report:delete'],
              popConfirm: {
                title: $t('ui.actionMessage.deleteConfirm', [row.id]),
                confirm: handleDelete.bind(null, row),
              },
            },
          ]"
        />
      </template>
    </Grid>
  </Page>
</template>
