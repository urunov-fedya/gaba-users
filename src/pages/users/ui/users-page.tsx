import { Users } from "lucide-react";
import { UsersList } from "@/features/users";

export function UsersPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <div className="mb-6 space-y-1">
        <div className="flex items-center gap-2">
          <Users className="h-6 w-6" />
          <h1 className="text-2xl font-bold tracking-tight">Пользователи</h1>
        </div>
        <p className="text-sm text-muted-foreground">
          Каталог пользователей с поиском и пагинацией
        </p>
      </div>

      <UsersList />
    </div>
  );
}
