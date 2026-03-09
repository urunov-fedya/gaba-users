import { apiServices } from "@/shared/api/api-services";
import type { ResponseApi } from "@/shared/types";
import type { UsersResponse } from "../model/types";

export type GetUsersParams = {
  limit: number;
  skip: number;
  q?: string;
};

export const userApi = {
  getUsers: async (params: GetUsersParams): Promise<ResponseApi<UsersResponse>> => {
    const searchingUrl = params.q ? "/search" : "";
    const response = await apiServices.get<ResponseApi<UsersResponse>>(`/users${searchingUrl}`, {
      params,
    });
    return response.data;
  },
};
