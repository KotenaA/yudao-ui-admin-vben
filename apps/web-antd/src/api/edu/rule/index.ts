import type { PageParam, PageResult } from '@vben/request';

import { requestClient } from '#/api/request';

export namespace EduRuleConfigApi {
  export interface ScoreRule {
    id?: number;
    name: string;
    gradeId?: number;
    status: number;
    remark?: string;
    metricWeights?: MetricWeightItem[];
    createTime?: string;
  }

  export interface MetricWeightItem {
    id?: number;
    metricType: number;
    weight: number;
    remark?: string;
  }

  export interface MetricWeight {
    id?: number;
    scoreRuleId: number;
    metricType: number;
    weight: number;
    remark?: string;
    createTime?: string;
  }

  export interface ReportTemplate {
    id?: number;
    name: string;
    reportType: number;
    content: string;
    status: number;
    defaulted: boolean;
    remark?: string;
    createTime?: string;
  }
}

export function getScoreRulePage(params: PageParam) {
  return requestClient.get<PageResult<EduRuleConfigApi.ScoreRule>>(
    '/edu/rule/score-rule/page',
    { params },
  );
}

export function getScoreRule(id: number) {
  return requestClient.get<EduRuleConfigApi.ScoreRule>(
    `/edu/rule/score-rule/get?id=${id}`,
  );
}

export function createScoreRule(data: EduRuleConfigApi.ScoreRule) {
  return requestClient.post('/edu/rule/score-rule/create', data);
}

export function updateScoreRule(data: EduRuleConfigApi.ScoreRule) {
  return requestClient.put('/edu/rule/score-rule/update', data);
}

export function deleteScoreRule(id: number) {
  return requestClient.delete(`/edu/rule/score-rule/delete?id=${id}`);
}

export function getMetricWeightPage(params: PageParam) {
  return requestClient.get<PageResult<EduRuleConfigApi.MetricWeight>>(
    '/edu/rule/metric-weight/page',
    { params },
  );
}

export function getMetricWeight(id: number) {
  return requestClient.get<EduRuleConfigApi.MetricWeight>(
    `/edu/rule/metric-weight/get?id=${id}`,
  );
}

export function createMetricWeight(data: EduRuleConfigApi.MetricWeight) {
  return requestClient.post('/edu/rule/metric-weight/create', data);
}

export function updateMetricWeight(data: EduRuleConfigApi.MetricWeight) {
  return requestClient.put('/edu/rule/metric-weight/update', data);
}

export function deleteMetricWeight(id: number) {
  return requestClient.delete(`/edu/rule/metric-weight/delete?id=${id}`);
}

export function getMetricWeightListByScoreRule(scoreRuleId: number) {
  return requestClient.get<EduRuleConfigApi.MetricWeight[]>(
    `/edu/rule/metric-weight/list-by-score-rule?scoreRuleId=${scoreRuleId}`,
  );
}

export function getReportTemplatePage(params: PageParam) {
  return requestClient.get<PageResult<EduRuleConfigApi.ReportTemplate>>(
    '/edu/rule/report-template/page',
    { params },
  );
}

export function getReportTemplate(id: number) {
  return requestClient.get<EduRuleConfigApi.ReportTemplate>(
    `/edu/rule/report-template/get?id=${id}`,
  );
}

export function createReportTemplate(data: EduRuleConfigApi.ReportTemplate) {
  return requestClient.post('/edu/rule/report-template/create', data);
}

export function updateReportTemplate(data: EduRuleConfigApi.ReportTemplate) {
  return requestClient.put('/edu/rule/report-template/update', data);
}

export function deleteReportTemplate(id: number) {
  return requestClient.delete(`/edu/rule/report-template/delete?id=${id}`);
}
