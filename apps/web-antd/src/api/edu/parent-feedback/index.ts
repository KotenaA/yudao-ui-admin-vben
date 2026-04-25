import type { PageParam, PageResult } from '@vben/request';

import { requestClient } from '#/api/request';

export namespace EduParentFeedbackApi {
  export interface Template {
    id?: number;
    name: string;
    feedbackType: number;
    content: string;
    status: number;
    defaulted?: boolean;
    remark?: string;
    createTime?: string;
  }

  export interface Feedback {
    id?: number;
    feedbackType: number;
    studentId: number;
    schoolId?: number;
    gradeId?: number;
    classGroupId?: number;
    teacherUserId?: number;
    templateId?: number;
    startDate: string;
    endDate: string;
    title: string;
    content: string;
    status?: number;
    generateTime?: string;
    remark?: string;
    createTime?: string;
  }

  export interface GenerateReq {
    feedbackType: number;
    studentIds?: number[];
    classGroupId?: number;
    startDate: string;
    endDate?: string;
    templateId?: number;
    teacherUserId?: number;
  }
}

export function getTemplatePage(params: PageParam) {
  return requestClient.get<PageResult<EduParentFeedbackApi.Template>>(
    '/edu/parent-feedback/template/page',
    { params },
  );
}

export function getTemplate(id: number) {
  return requestClient.get<EduParentFeedbackApi.Template>(
    `/edu/parent-feedback/template/get?id=${id}`,
  );
}

export function createTemplate(data: EduParentFeedbackApi.Template) {
  return requestClient.post('/edu/parent-feedback/template/create', data);
}

export function updateTemplate(data: EduParentFeedbackApi.Template) {
  return requestClient.put('/edu/parent-feedback/template/update', data);
}

export function deleteTemplate(id: number) {
  return requestClient.delete(`/edu/parent-feedback/template/delete?id=${id}`);
}

export function getFeedbackPage(params: PageParam) {
  return requestClient.get<PageResult<EduParentFeedbackApi.Feedback>>(
    '/edu/parent-feedback/page',
    { params },
  );
}

export function getFeedback(id: number) {
  return requestClient.get<EduParentFeedbackApi.Feedback>(
    `/edu/parent-feedback/get?id=${id}`,
  );
}

export function generateFeedback(data: EduParentFeedbackApi.GenerateReq) {
  return requestClient.post<number[]>('/edu/parent-feedback/generate', data);
}

export function updateFeedback(data: EduParentFeedbackApi.Feedback) {
  return requestClient.put('/edu/parent-feedback/update', data);
}

export function deleteFeedback(id: number) {
  return requestClient.delete(`/edu/parent-feedback/delete?id=${id}`);
}

export function copyFeedbackContent(id: number) {
  return requestClient.get<string>(
    `/edu/parent-feedback/copy-content?id=${id}`,
  );
}

export function exportFeedbackWord(id: number) {
  return requestClient.download(`/edu/parent-feedback/export-word?id=${id}`);
}
