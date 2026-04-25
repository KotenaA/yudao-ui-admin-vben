import type { PageParam, PageResult } from '@vben/request';

import { requestClient } from '#/api/request';

export namespace EduLearningReportApi {
  export interface LearningReport {
    id?: number;
    reportType: number;
    studentId?: number;
    studentName?: string;
    classGroupId?: number;
    classGroupName?: string;
    schoolId: number;
    gradeId: number;
    startDate: string;
    endDate: string;
    title: string;
    content?: string;
    totalScore?: number;
    status: number;
    templateId?: number;
    templateName?: string;
    remark?: string;
    createTime?: string;
  }

  export interface GenerateReq {
    reportType: number;
    studentIds?: number[] | string;
    classGroupId?: number;
    startDate: string;
    endDate: string;
    templateId?: number;
  }
}

export function getLearningReportPage(params: PageParam) {
  return requestClient.get<PageResult<EduLearningReportApi.LearningReport>>(
    '/edu/report/page',
    { params },
  );
}

export function getLearningReport(id: number) {
  return requestClient.get<EduLearningReportApi.LearningReport>(
    `/edu/report/get?id=${id}`,
  );
}

export function createLearningReport(
  data: EduLearningReportApi.LearningReport,
) {
  return requestClient.post('/edu/report/create', data);
}

export function updateLearningReport(
  data: EduLearningReportApi.LearningReport,
) {
  return requestClient.put('/edu/report/update', data);
}

export function deleteLearningReport(id: number) {
  return requestClient.delete(`/edu/report/delete?id=${id}`);
}

export function generateLearningReports(
  data: EduLearningReportApi.GenerateReq,
) {
  return requestClient.post<number>('/edu/report/generate', data);
}

export function exportLearningReportWord(id: number) {
  return requestClient.get(`/edu/report/export/word?id=${id}`, {
    responseType: 'blob',
  });
}

export function exportLearningReportPdf(id: number) {
  return requestClient.get(`/edu/report/export/pdf?id=${id}`, {
    responseType: 'blob',
  });
}
