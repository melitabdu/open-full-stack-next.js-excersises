
import Link from "next/link";
import { getUsers } from "../services/users";

export const instant = false;

export default async function UsersPage() {
  const users = await getUsers();

  return (
    <div>
      <h1>Users</h1>

      {users.map((user) => (
        <div key={user.id}>
          <h2>
            <Link href={`/users/${user.username}`}>
              {user.name}
            </Link>
          </h2>

          <p>Username: {user.username}</p>
        </div>
      ))}
    </div>
  );
}
