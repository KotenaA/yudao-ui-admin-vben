<script lang="ts" setup>
import type { VxeTableGridOptions } from '#/adapter/vxe-table';
import type { EduStudentStatApi } from '#/api/edu/stat';

import { onMounted } from 'vue';

import { ContentWrap, Page } from '@vben/common-ui';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { useVbenVxeGrid } from '#/adapter/vxe-table';
import { getStatWarning } from '#/api/edu/stat';

import { useFormSchema, useGridColumns } from './data';

const [QueryForm, formApi] = useVbenForm({
  commonConfig: {
    componentProps: {
      class: 'w-full',
    },
  },
  schema: useFormSchema(),
  showCollapseButton: true,
  submitButtonOptions: {
    content: '查询',
  },
  wrapperClass: 'grid-cols-1 md:grid-cols-3',
  handleSubmit: async () => {
    await handleQuery();
  },
});

const [Grid, gridApi] = useVbenVxeGrid({
  gridOptions: {
    columns: useGridColumns(),
    height: 'auto',
    keepSource: true,
    pagerConfig: {
      enabled: false,
    },
    rowConfig: {
      keyField: 'studentId',
      isHover: true,
    },
    toolbarConfig: {
      enabled: false,
    },
  } as VxeTableGridOptions<EduStudentStatApi.WarningResp>,
});

async function handleQuery() {
  const values = await formApi.getValues();
  if (!values.statDate) {
    message.warning('请选择统计日期');
    return;
  }
  try {
    const res = await getStatWarning({
      classGroupId: values.classGroupId,
      gradeId: values.gradeId,
      schoolId: values.schoolId,
      statDate: values.statDate,
      scoreThreshold: values.scoreThreshold,
      warningType: values.warningType,
    });
    await gridApi.grid.reloadData(res);
  } catch {
    message.error('查询失败');
  }
}

onMounted(() => {
  handleQuery();
});
</script>

<template>
  <Page auto-content-height>
    <ContentWrap>
      <QueryForm />
      <Grid class="mt-4" />
    </ContentWrap>
  </Page>
</template>
