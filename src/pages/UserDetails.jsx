import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { getUserById } from "../services/api";
import Loader from "../components/Loader";

function UserDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      const localUsers =
        JSON.parse(localStorage.getItem("users")) || [];

      const localUser = localUsers.find(
        (u) => String(u.id) === String(id)
      );

      if (localUser) {
        setUser(localUser);
      } else {
        const data = await getUserById(id);
        setUser(data);
      }
    } catch (error) {
      alert("Failed to fetch user");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="max-w-3xl mx-auto p-6">

      <button
        onClick={() => navigate("/users")}
        className="mb-6 text-blue-600 hover:underline"
      >
        ← Back to Users
      </button>

      <div className="bg-white rounded-2xl shadow-xl border">

        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-t-2xl p-8 text-white">

          <div className="flex items-center gap-5">

            <div className="w-20 h-20 rounded-full bg-white text-blue-600 flex items-center justify-center text-3xl font-bold">
              {user.firstName?.charAt(0)}
            </div>

            <div>
              <h1 className="text-3xl font-bold">
                {user.firstName} {user.lastName}
              </h1>

              <p className="opacity-90">
                {user.email}
              </p>
            </div>

          </div>

        </div>

        {/* Body */}

        <div className="p-8 space-y-6">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <div>
              <p className="text-gray-500 text-sm">
                Email
              </p>

              <h3 className="font-semibold">
                {user.email}
              </h3>
            </div>

            <div>
              <p className="text-gray-500 text-sm">
                Phone
              </p>

              <h3 className="font-semibold">
                {user.phone}
              </h3>
            </div>

            <div>
              <p className="text-gray-500 text-sm">
                Role
              </p>

              <span
                className={`inline-block mt-1 px-3 py-1 rounded-full text-sm font-semibold ${
                  user.role === "admin"
                    ? "bg-green-100 text-green-700"
                    : "bg-blue-100 text-blue-700"
                }`}
              >
                {user.role === "admin"
                  ? "Admin"
                  : "User"}
              </span>
            </div>

            <div>
              <p className="text-gray-500 text-sm">
                User ID
              </p>

              <h3 className="font-semibold">
                {user.id}
              </h3>
            </div>

          </div>

          <div className="flex gap-4 pt-4">

            <Link to={`/users/edit/${user.id}`}>
              <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg">
                Edit User
              </button>
            </Link>

            <button
              onClick={() => navigate("/users")}
              className="bg-gray-700 hover:bg-gray-800 text-white px-6 py-3 rounded-lg"
            >
              Back
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default UserDetails;