import { useState, useCallback } from "react";
import { useDebounce } from "@/shared/hooks/use-debounce";
import { useGetUsers } from "@/entities/user";

const LIMIT = 10;

export function useUsers() {
  const [page, setPage] = useState(1);
  const [search, setSearchValue] = useState("");

  const debouncedSearch = useDebounce(search, 400);
  const skip = (page - 1) * LIMIT;

  const userApi = useGetUsers({ limit: LIMIT, skip, q: debouncedSearch });

  const users = userApi.data?.users ?? [];
  const total = userApi.data?.total ?? 0;
  const totalPages = Math.ceil(total / LIMIT);

  const setSearch = useCallback((value: string) => {
    setSearchValue(value);
    setPage(1);
  }, []);

  return {
    users,
    total,
    page,
    totalPages,
    isLoading: userApi.isLoading,
    isError: userApi.isError,
    search,
    setSearch,
    setPage,
  };
}
