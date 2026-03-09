import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Badge,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@ui";
import type { User } from "../model/types";

interface UsersTableProps {
  users: User[];
}

export function UsersTable({ users }: UsersTableProps) {
  return (
    <div className="rounded-xl border border-border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[250px]">Пользователь</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Телефон</TableHead>
            <TableHead>Город</TableHead>
            <TableHead>Компания</TableHead>
            <TableHead className="text-right">Возраст</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((user) => {
            const fullName = `${user.firstName} ${user.lastName}`;
            const initials = `${user.firstName[0]}${user.lastName[0]}`;

            return (
              <TableRow key={user.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8 shrink-0">
                      <AvatarImage src={user.image} alt={fullName} />
                      <AvatarFallback className="text-xs">{initials}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                      <span className="text-sm font-medium leading-none">{fullName}</span>
                      <Badge variant="secondary" className="mt-1 w-fit text-[10px] px-1.5 py-0">
                        {user.role}
                      </Badge>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground">{user.email}</TableCell>
                <TableCell className="text-muted-foreground">{user.phone}</TableCell>
                <TableCell className="text-muted-foreground">
                  {user.address ? `${user.address.city}, ${user.address.state}` : "—"}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {user.company ? `${user.company.name}` : "—"}
                </TableCell>
                <TableCell className="text-right">
                  {user.age} <span className="text-muted-foreground">({user.gender === "male" ? "м" : "ж"})</span>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
