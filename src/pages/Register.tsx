import React, { useState } from "react";
import UserForm from "../components/UserForm";
import UserList from "../components/UserList";
import type { User } from "../types/User";

const Register: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const handleAddOrUpdate = (user: User) => {
    if (editingUser) {
      setUsers(users.map((u) => (u.id === user.id ? user : u)));
      setEditingUser(null);
    } else {
      setUsers([...users, user]);
    }
  };

  return (
    <div className="container">
      <div className="max-w-screen-xl mx-auto px-2 py-4">
        <div className="p-6">
          <h1 className="text-2xl mb-6 text-center font-bold">
            {/* {editingUser ? "Edit User" : "Register User"} */}
          </h1>

          {/* Grid container: 6 columns */}
          <div className="grid grid-cols-6 gap-6">
            {/* Form: span 3 out of 6 columns */}
            <div className="col-span-6 md:col-span-3">
              <h1 className="text-2xl mb-6 text-center font-bold">
                Register User
              </h1>
              <UserForm
                onSubmit={handleAddOrUpdate}
                initialData={editingUser || undefined}
              />
            </div>

            {/* User List: span 3 out of 6 columns */}
            <div className="col-span-6 md:col-span-3">
              <h1 className="text-2xl mb-6 text-center font-bold">Edit User</h1>
              <UserList users={users} onEdit={(u) => setEditingUser(u)} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
