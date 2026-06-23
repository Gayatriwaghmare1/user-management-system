import { useEffect, useState } from "react";
import { getUsers, deleteUser } from "../services/api";
import Loader from "../components/Loader";
import UserCard from "../components/UserCard";
import MobileUserCard from "../components/MobileUserCard";

function UserList() {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("all");

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    filterUsers();
  }, [search, role, users]);

  const fetchUsers = async () => {
    try {
      setLoading(true);

      const data = await getUsers();

      const apiUsers = data.users;
      const localUsers =
        JSON.parse(localStorage.getItem("users")) || [];

      const allUsers = [...localUsers, ...apiUsers];

      setUsers(allUsers);
      setFilteredUsers(allUsers);
    } catch (error) {
      alert("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete User?")) return;

    try {
      const localUsers =
        JSON.parse(localStorage.getItem("users")) || [];

      const isLocalUser = localUsers.some(
        (user) => String(user.id) === String(id)
      );

      if (isLocalUser) {
        const updatedLocal = localUsers.filter(
          (user) => String(user.id) !== String(id)
        );

        localStorage.setItem(
          "users",
          JSON.stringify(updatedLocal)
        );
      } else {
        await deleteUser(id);
      }

      const updatedUsers = users.filter(
        (user) => String(user.id) !== String(id)
      );

      setUsers(updatedUsers);
      setFilteredUsers(updatedUsers);

      alert("User Deleted Successfully");
    } catch (error) {
      console.error(error);
      alert("Delete Failed");
    }
  };

  const filterUsers = () => {
    let data = [...users];

    if (search) {
      data = data.filter((user) =>
        `${user.firstName} ${user.lastName}`
          .toLowerCase()
          .includes(search.toLowerCase())
      );
    }

    if (role !== "all") {
      data = data.filter(
        (user) => (user.role || "user").toLowerCase() === role
      );
    }

    setFilteredUsers(data);
  };

  if (loading) return <Loader />;

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">

        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            User Management
          </h1>

          <p className="text-gray-500 mt-1">
            Total Users : {filteredUsers.length}
          </p>
        </div>

      </div>

      {/* Search */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">

        <input
          type="text"
          placeholder="Search User..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-80 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="w-full md:w-44 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">All Roles</option>
          <option value="admin">Admin</option>
          <option value="user">User</option>
        </select>

      </div>

      {/* Table */}
{/* Users */}

{filteredUsers.length === 0 ? (
  <div className="bg-white rounded-xl shadow-md p-10 text-center">
    <h3 className="text-xl font-semibold text-gray-500">
      No Users Found
    </h3>
  </div>
) : (
  <>
    {/* Desktop */}
    <div className="hidden md:block bg-white rounded-xl shadow-lg border overflow-x-auto">

      <table className="w-full min-w-[900px]">

        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="px-6 py-4 text-left">Name</th>
            <th className="px-6 py-4 text-left">Email</th>
            <th className="px-6 py-4 text-left">Phone</th>
            <th className="px-6 py-4 text-center">Role</th>
            <th className="px-6 py-4 text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredUsers.map((user) => (
            <UserCard
              key={user.id}
              user={user}
              onDelete={handleDelete}
            />
          ))}
        </tbody>

      </table>

    </div>

    {/* Mobile */}
    <div className="grid gap-4 md:hidden">

      {filteredUsers.map((user) => (
        <MobileUserCard
          key={user.id}
          user={user}
          onDelete={handleDelete}
        />
      ))}

    </div>
  </>
)}

    </div>
  );
}

export default UserList;