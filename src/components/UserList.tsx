import React, { useState } from "react";
import type { User, UserRole } from "../types/User";

interface Props {
  users: User[];
  onEdit: (user: User) => void;
}

const UserList: React.FC<Props> = ({ users, onEdit }) => {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<UserRole | "">("");

  const filtered = users.filter(
    (u) =>
      (roleFilter === "" || u.role === roleFilter) &&
      u.firstName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <div className="mx-auto">
    <div className="mt-6 overflow-x-auto p-6 rounded shadow space-y-4 dark:bg-white" >
  <div className="flex gap-4 mb-4">
    <input
      placeholder="Search by name"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="input dark:text-black"
    />
    <select
      value={roleFilter}
      onChange={(e) => setRoleFilter(e.target.value as UserRole | "")}
      className="input dark:text-black"
    >
      <option value="">All Roles</option>
      <option>Admin</option>
      <option>Front-desk</option>
      <option>Doctor</option>
      <option>Nurse</option>
      <option>Lab tech</option>
      <option>Scan tech</option>
    </select>
  </div>

  <table className="min-w-full border-collapse border text-sm">
    <thead>
      <tr className="bg-gray-200 dark:bg-gray-700">
        <th className="border px-2 py-1 whitespace-nowrap text-white">Photo</th>
        <th className="border px-2 py-1 whitespace-nowrap text-white">Name</th>
        <th className="border px-2 py-1 whitespace-nowrap text-white">Username</th>
        <th className="border px-2 py-1 whitespace-nowrap text-white">Role</th>
        <th className="border px-2 py-1 whitespace-nowrap text-white">Email</th>
        <th className="border px-2 py-1 whitespace-nowrap text-white">Contact</th>
        <th className="border px-2 py-1 whitespace-nowrap text-white">Actions</th>
      </tr>
    </thead>
    <tbody>
      {filtered.map((u) => (
        <tr key={u.id} className="text-center dark:text-black">
          <td className="border px-2 py-1">
            {u.profilePhoto ? (
              <img src={u.profilePhoto} className="w-10 h-10 rounded-full mx-auto" />
            ) : (
              "N/A"
            )}
          </td>
          <td className="border px-2 py-1 dark:text-black">{u.firstName}</td>
          <td className="border px-2 py-1 dark:text-black">{u.username}</td>
          <td className="border px-2 py-1 dark:text-black">{u.role}</td>
          <td className="border px-2 py-1 dark:text-black">{u.email}</td>
          <td className="border px-2 py-1 dark:text-black">{u.contact}</td>
          <td className="border px-2 py-1 dark:text-black">
            <button
              className="px-2 py-1 bg-green-600 text-white rounded"
              onClick={() => onEdit(u)}
            >
              Edit
            </button>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>
    </div>
    </div>
  );
};

export default UserList;
