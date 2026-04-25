import type { PageParam, PageResult } from '@vben/request';

import { requestClient } from '#/api/request';

export namespace EduStudentStatApi {
  export interface DailyStat {
    id?: number;
    statDate: string;
    studentId: number;
    studentName?: string;
    schoolId: number;
    gradeId: number;
    classGroupId: number;
    classGroupName?: string;
    homeworkAvgDuration?: number;
    homeworkFirstCorrectRate?: number;
    homeworkCompletionDegree?: number;
    studyFocusDegree?: number;
    studyPositivityDegree?: number;
    studyMasteryDegree?: number;
    sportCompletionRate?: number;
    mealNormalRate?: number;
    pickupExceptionCount?: number;
    totalScore?: number;
    createTime?: string;
  }

  export interface WeeklyStat {
    id?: number;
    startDate: string;
    endDate: string;
    studentId: number;
    studentName?: string;
    schoolId: number;
    gradeId: number;
    classGroupId: number;
    classGroupName?: string;
    homeworkAvgDuration?: number;
    homeworkFirstCorrectRate?: number;
    homeworkCompletionDegree?: number;
    studyFocusDegree?: number;
    studyPositivityDegree?: number;
    studyMasteryDegree?: number;
    sportCompletionRate?: number;
    mealNormalRate?: number;
    pickupExceptionCount?: number;
    totalScore?: number;
    createTime?: string;
  }

  export interface MonthlyStat {
    id?: number;
    statYear: number;
    statMonth: number;
    studentId: number;
    studentName?: string;
    schoolId: number;
    gradeId: number;
    classGroupId: number;
    classGroupName?: string;
    homeworkAvgDuration?: number;
    homeworkFirstCorrectRate?: number;
    homeworkCompletionDegree?: number;
    studyFocusDegree?: number;
    studyPositivityDegree?: number;
    studyMasteryDegree?: number;
    sportCompletionRate?: number;
    mealNormalRate?: number;
    pickupExceptionCount?: number;
    totalScore?: number;
    createTime?: string;
  }

  export interface TrendReq {
    studentId?: number;
    classGroupId?: number;
    gradeId?: number;
    schoolId?: number;
    startDate: string;
    endDate: string;
    statDimension: number;
  }

  export interface TrendResp {
    dateList: string[];
    homeworkAvgDurationList: number[];
    homeworkFirstCorrectRateList: number[];
    homeworkCompletionDegreeList: number[];
    studyFocusDegreeList: number[];
    studyPositivityDegreeList: number[];
    studyMasteryDegreeList: number[];
    sportCompletionRateList: number[];
    mealNormalRateList: number[];
    totalScoreList: number[];
  }

  export interface RankReq {
    classGroupId?: number;
    gradeId?: number;
    schoolId?: number;
    statDate: string;
    orderBy?: string;
    topN?: number;
  }

  export interface RankResp {
    rank: number;
    studentId: number;
    studentName?: string;
    classGroupName?: string;
    totalScore?: number;
    homeworkFirstCorrectRate?: number;
    studyFocusDegree?: number;
    sportCompletionRate?: number;
  }

  export interface WarningReq {
    classGroupId?: number;
    gradeId?: number;
    schoolId?: number;
    statDate: string;
    scoreThreshold?: number;
    warningType?: number;
  }

  export interface WarningResp {
    studentId: number;
    studentName?: string;
    classGroupName?: string;
    totalScore?: number;
    homeworkCompletionDegree?: number;
    studyFocusDegree?: number;
    sportCompletionRate?: number;
    pickupExceptionCount?: number;
    warningType?: string;
    warningDesc: string;
  }

  export interface RecalculateReq {
    startDate: string;
    endDate: string;
  }
}

export function getStudentStatDailyPage(params: PageParam) {
  return requestClient.get<PageResult<EduStudentStatApi.DailyStat>>(
    '/edu/stat/daily/page',
    { params },
  );
}

export function getStudentStatWeeklyPage(params: PageParam) {
  return requestClient.get<PageResult<EduStudentStatApi.WeeklyStat>>(
    '/edu/stat/weekly/page',
    { params },
  );
}

export function getStudentStatMonthlyPage(params: PageParam) {
  return requestClient.get<PageResult<EduStudentStatApi.MonthlyStat>>(
    '/edu/stat/monthly/page',
    { params },
  );
}

export function getStatTrend(params: EduStudentStatApi.TrendReq) {
  return requestClient.get<EduStudentStatApi.TrendResp>('/edu/stat/trend', {
    params,
  });
}

export function getStatRank(params: EduStudentStatApi.RankReq) {
  return requestClient.get<EduStudentStatApi.RankResp[]>('/edu/stat/rank', {
    params,
  });
}

export function getStatWarning(params: EduStudentStatApi.WarningReq) {
  return requestClient.get<EduStudentStatApi.WarningResp[]>(
    '/edu/stat/warning',
    { params },
  );
}

export function recalculateDailyStat(data: EduStudentStatApi.RecalculateReq) {
  return requestClient.post<number>('/edu/stat/recalculate/daily', data);
}

export function recalculateWeeklyStat(data: EduStudentStatApi.RecalculateReq) {
  return requestClient.post<number>('/edu/stat/recalculate/weekly', data);
}

export function recalculateMonthlyStat(data: EduStudentStatApi.RecalculateReq) {
  return requestClient.post<number>('/edu/stat/recalculate/monthly', data);
}
