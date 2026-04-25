<script lang="ts" setup>
import type { VxeTableGridOptions } from '#/adapter/vxe-table';
import type { EduStudentStatApi } from '#/api/edu/stat';

import { ref } from 'vue';

import { Page } from '@vben/common-ui';

import { Tabs } from 'ant-design-vue';

import { useVbenVxeGrid } from '#/adapter/vxe-table';
import {
  getStudentStatDailyPage,
  getStudentStatMonthlyPage,
  getStudentStatWeeklyPage,
} from '#/api/edu/stat';

import {
  useDailyGridColumns,
  useGridFormSchema,
  useMonthlyGridColumns,
  useWeeklyGridColumns,
} from './data';

const activeTab = ref('daily');

const tabConfig = {
  daily: {
    title: '学生日统计',
    columns: useDailyGridColumns(),
    query: getStudentStatDailyPage,
  },
  weekly: {
    title: '学生周统计',
    columns: useWeeklyGridColumns(),
    query: getStudentStatWeeklyPage,
  },
  monthly: {
    title: '学生月统计',
    columns: useMonthlyGridColumns(),
    query: getStudentStatMonthlyPage,
  },
};

const [Grid, gridApi] = useVbenVxeGrid({
  formOptions: {
    schema: useGridFormSchema(),
  },
  gridOptions: {
    columns: tabConfig.daily.columns,
    height: 'auto',
    keepSource: true,
    proxyConfig: {
      ajax: {
        query: async ({ page }, formValues) => {
          const config = tabConfig[activeTab.value as keyof typeof tabConfig];
          return await config.query({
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
  } as VxeTableGridOptions<EduStudentStatApi.DailyStat>,
});

function handleTabChange(key: number | string) {
  const keyStr = String(key);
  activeTab.value = keyStr;
  const config = tabConfig[keyStr as keyof typeof tabConfig];
  gridApi.setGridOptions({
    columns: config.columns,
  });
  gridApi.query();
}
</script>

<template>
  <Page auto-content-height>
    <Tabs v-model:active-key="activeTab" @change="handleTabChange">
      <Tabs.TabPane key="daily" tab="日统计" />
      <Tabs.TabPane key="weekly" tab="周统计" />
      <Tabs.TabPane key="monthly" tab="月统计" />
    </Tabs>
    <Grid :table-title="tabConfig[activeTab as keyof typeof tabConfig].title" />
  </Page>
</template>
