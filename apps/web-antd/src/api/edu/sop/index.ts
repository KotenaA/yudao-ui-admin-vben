import type { PageParam, PageResult } from '@vben/request';

import { requestClient } from '#/api/request';

export namespace EduSopProcessApi {
  export interface SopProcess {
    id?: number;
    name: string;
    sopType: number;
    classGroupId?: number;
    classGroupName?: string;
    status: number;
    description?: string;
    steps?: SopStepItem[];
    remark?: string;
    createTime?: string;
  }

  export interface SopStepItem {
    id?: number;
    name: string;
    description?: string;
    role?: number;
    sort: number;
    required: boolean;
    checkStandard?: string;
    remark?: string;
  }
}

export function getSopProcessPage(params: PageParam) {
  return requestClient.get<PageResult<EduSopProcessApi.SopProcess>>(
    '/edu/sop/process/page',
    { params },
  );
}

export function getSopProcess(id: number) {
  return requestClient.get<EduSopProcessApi.SopProcess>(
    `/edu/sop/process/get?id=${id}`,
  );
}

export function createSopProcess(data: EduSopProcessApi.SopProcess) {
  return requestClient.post('/edu/sop/process/create', data);
}

export function updateSopProcess(data: EduSopProcessApi.SopProcess) {
  return requestClient.put('/edu/sop/process/update', data);
}

export function deleteSopProcess(id: number) {
  return requestClient.delete(`/edu/sop/process/delete?id=${id}`);
}

export function getSopProcessListByTypeAndClassGroup(
  sopType: number,
  classGroupId?: number,
) {
  return requestClient.get<EduSopProcessApi.SopProcess[]>(
    '/edu/sop/process/list-by-type',
    { params: { sopType, classGroupId } },
  );
}
