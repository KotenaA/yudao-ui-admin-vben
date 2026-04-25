<script lang="ts" setup>
import type { VxeTableGridOptions } from '#/adapter/vxe-table';
import type { EduLearningReportApi } from '#/api/edu/report';

import { Page, useVbenModal } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { ACTION_ICON, TableAction, useVbenVxeGrid } from '#/adapter/vxe-table';
import {
  deleteLearningReport,
  exportLearningReportPdf,
  exportLearningReportWord,
  getLearningReportPage,
} from '#/api/edu/report';
import { $t } from '#/locales';

import { useGridColumns, useGridFormSchema } from './data';
import Form from './modules/form.vue';
import GenerateModal from './modules/generate.vue';

const [FormModal, formModalApi] = useVbenModal({
  connectedComponent: Form,
  destroyOnClose: true,
});

const [GenerateFormModal, generateFormModalApi] = useVbenModal({
  connectedComponent: GenerateModal,
  destroyOnClose: true,
});

function handleRefresh() {
  gridApi.query();
}

function handleCreate() {
  formModalApi.setData(null).open();
}

function handleEdit(row: EduLearningReportApi.LearningReport) {
  formModalApi.setData(row).open();
}

async function handleDelete(row: EduLearningReportApi.LearningReport) {
  const hideLoading = message.loading({
    content: $t('ui.actionMessage.deleting', [row.id]),
    duration: 0,
  });
  try {
    await deleteLearningReport(row.id!);
    message.success($t('ui.actionMessage.deleteSuccess'));
    handleRefresh();
  } finally {
    hideLoading();
  }
}

function handleGenerate() {
  generateFormModalApi.setData(null).open();
}

async function handleExportWord(row: EduLearningReportApi.LearningReport) {
  if (!row.id) {
    message.warning('报告编号不能为空');
    return;
  }
  const hideLoading = message.loading({
    content: '正在导出 Word...',
    duration: 0,
  });
  try {
    const blob = await exportLearningReportWord(row.id);
    const url = window.URL.createObjectURL(new Blob([blob]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${row.title}.docx`);
    document.body.append(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
    message.success('导出成功');
  } catch {
    message.error('导出失败');
  } finally {
    hideLoading();
  }
}

async function handleExportPdf(row: EduLearningReportApi.LearningReport) {
  if (!row.id) {
    message.warning('报告编号不能为空');
    return;
  }
  const hideLoading = message.loading({
    content: '正在导出 PDF...',
    duration: 0,
  });
  try {
    const blob = await exportLearningReportPdf(row.id);
    const url = window.URL.createObjectURL(new Blob([blob]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${row.title}.pdf`);
    document.body.append(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
    message.success('导出成功');
  } catch {
    message.error('导出失败');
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
          return await getLearningReportPage({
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
  } as VxeTableGridOptions<EduLearningReportApi.LearningReport>,
});
</script>

<template>
  <Page auto-content-height>
    <FormModal @success="handleRefresh" />
    <GenerateFormModal @success="handleRefresh" />
    <Grid table-title="学情报告">
      <template #toolbar-tools>
        <TableAction
          :actions="[
            {
              label: '批量生成',
              type: 'primary',
              icon: ACTION_ICON.ADD,
              auth: ['edu:learning-report:generate'],
              onClick: handleGenerate,
            },
            {
              label: $t('common.add'),
              type: 'default',
              icon: ACTION_ICON.ADD,
              auth: ['edu:learning-report:create'],
              onClick: handleCreate,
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
              auth: ['edu:learning-report:update'],
              onClick: handleEdit.bind(null, row),
            },
            {
              label: 'Word',
              type: 'link',
              icon: ACTION_ICON.DOWNLOAD,
              auth: ['edu:learning-report:export'],
              onClick: handleExportWord.bind(null, row),
            },
            {
              label: 'PDF',
              type: 'link',
              icon: ACTION_ICON.DOWNLOAD,
              auth: ['edu:learning-report:export'],
              onClick: handleExportPdf.bind(null, row),
            },
            {
              label: $t('common.delete'),
              type: 'link',
              danger: true,
              icon: ACTION_ICON.DELETE,
              auth: ['edu:learning-report:delete'],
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
