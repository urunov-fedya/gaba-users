import { useQuery } from "@tanstack/react-query";
import type { ResponseApi } from "@types";
import { cleanObject } from "@lib";
import { userApi, type GetUsersParams } from "./user-api";
import type { UsersResponse } from "../model/types";
import { defaultUsersParams } from "../model/constants";

export const useGetUsers = (params: GetUsersParams = defaultUsersParams) => {
  return useQuery<ResponseApi<UsersResponse>>({
    queryKey: ["users", params],
    queryFn: () => userApi.getUsers(cleanObject(params)),
  });
};
