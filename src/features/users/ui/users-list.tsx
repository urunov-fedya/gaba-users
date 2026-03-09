import { Search, AlertCircle } from "lucide-react";
import { Pagination, Skeleton } from "@ui";
import { UsersTable } from "@/entities/user";
import { UsersSearch } from "./users-search";
import { useUsers } from "../hooks/use-users";

export function UsersList() {
  const {
    users,
    total,
    page,
    totalPages,
    isLoading,
    isError,
    search,
    setSearch,
    setPage,
  } = useUsers();

  return (
    <div className="space-y-4">
      <UsersSearch value={search} onChange={setSearch} />

      {!isLoading && !isError && (
        <p className="text-sm text-muted-foreground">
          {total > 0
            ? `Найдено ${total} пользовател${total === 1 ? "ь" : total < 5 ? "я" : "ей"}`
            : "Ничего не найдено"}
        </p>
      )}

      {isError && (
        <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-destructive/50 bg-destructive/5 p-8 text-center">
          <AlertCircle className="h-8 w-8 text-destructive" />
          <p className="text-sm font-medium text-destructive">Не удалось загрузить пользователей</p>
        </div>
      )}

      {isLoading && (
        <div className="rounded-xl border border-border p-4 space-y-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-10 w-full" />
          ))}
        </div>
      )}

      {!isLoading && !isError && users.length > 0 && (
        <UsersTable users={users} />
      )}

      {!isLoading && !isError && users.length === 0 && search && (
        <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-border p-8 text-center">
          <Search className="h-8 w-8 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">
            По запросу «{search}» ничего не найдено
          </p>
        </div>
      )}

      {!isLoading && totalPages > 1 && (
        <div className="mt-2">
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </div>
      )}
    </div>
  );
}
