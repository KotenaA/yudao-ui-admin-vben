import type { PageParam, PageResult } from '@vben/request';

import { requestClient } from '#/api/request';

export namespace EduDailyReportApi {
  export interface DailyReport {
    id?: number;
    reportDate: string;
    studentId: number;
    schoolId: number;
    gradeId: number;
    classGroupId: number;
    teacherUserId?: number;
    status?: number;
    submitTime?: string;
    submitUserId?: number;
    returnReason?: string;
    teacherComment?: string;
    remark?: string;
    createTime?: string;
    homeworkRecords?: HomeworkRecord[];
    studyRecords?: StudyRecord[];
    sportRecords?: SportRecord[];
    mealRecord?: MealRecord;
    pickupRecord?: PickupRecord;
    starRecords?: StarRecord[];
  }

  export interface HomeworkRecord {
    subjectName: string;
    homeworkContent?: string;
    durationMinutes?: number;
    completionDegree?: number;
    firstCorrectRate?: number;
    correctionStatus?: number;
    teacherComment?: string;
    sort?: number;
  }

  export interface StudyRecord {
    studyContent?: string;
    focusDegree?: number;
    positivityDegree?: number;
    masteryDegree?: number;
    teacherComment?: string;
    sort?: number;
  }

  export interface SportRecord {
    sportItem?: string;
    durationMinutes?: number;
    completionStatus?: number;
    physicalPerformance?: number;
    teacherComment?: string;
    sort?: number;
  }

  export interface MealRecord {
    mealStatus?: number;
    appetite?: number;
    remark?: string;
  }

  export interface PickupRecord {
    arriveTime?: string;
    leaveTime?: string;
    pickupPerson?: string;
    exceptionInfo?: string;
  }

  export interface StarRecord {
    starType: number;
    reason?: string;
    sort?: number;
  }

  export interface GenerateReq {
    classGroupId: number;
    reportDate: string;
    teacherUserId?: number;
  }

  export interface ReturnReq {
    id: number;
    returnReason: string;
  }
}

export function getDailyReportPage(params: PageParam) {
  return requestClient.get<PageResult<EduDailyReportApi.DailyReport>>(
    '/edu/daily-report/page',
    { params },
  );
}

export function getDailyReport(id: number) {
  return requestClient.get<EduDailyReportApi.DailyReport>(
    `/edu/daily-report/get?id=${id}`,
  );
}

export function createDailyReport(data: EduDailyReportApi.DailyReport) {
  return requestClient.post('/edu/daily-report/create', data);
}

export function updateDailyReport(data: EduDailyReportApi.DailyReport) {
  return requestClient.put('/edu/daily-report/update', data);
}

export function deleteDailyReport(id: number) {
  return requestClient.delete(`/edu/daily-report/delete?id=${id}`);
}

export function generateDailyReports(data: EduDailyReportApi.GenerateReq) {
  return requestClient.post<number>('/edu/daily-report/generate', data);
}

export function submitDailyReport(id: number) {
  return requestClient.put(`/edu/daily-report/submit?id=${id}`);
}

export function returnDailyReport(data: EduDailyReportApi.ReturnReq) {
  return requestClient.put('/edu/daily-report/return', data);
}
