<script lang="ts" setup>
import type { EchartsUIType } from '@vben/plugins/echarts';

import { onMounted, ref } from 'vue';

import { ContentWrap, Page } from '@vben/common-ui';
import { EchartsUI, useEcharts } from '@vben/plugins/echarts';

import { message } from 'ant-design-vue';

import { useVbenForm } from '#/adapter/form';
import { getStatTrend } from '#/api/edu/stat';

import { getTrendChartOptions } from './chartOptions';
import { useFormSchema } from './data';

const chartRef = ref<EchartsUIType>();
const { renderEcharts } = useEcharts(chartRef);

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

async function handleQuery() {
  const values = await formApi.getValues();
  if (!values.dateRange || values.dateRange.length !== 2) {
    message.warning('请选择时间范围');
    return;
  }
  try {
    const res = await getStatTrend({
      studentId: values.studentId,
      classGroupId: values.classGroupId,
      gradeId: values.gradeId,
      schoolId: values.schoolId,
      startDate: values.dateRange[0],
      endDate: values.dateRange[1],
      statDimension: values.statDimension || 1,
    });
    await renderEcharts(getTrendChartOptions(res));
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
      <EchartsUI class="mt-4 h-96 w-full" ref="chartRef" />
    </ContentWrap>
  </Page>
</template>
