import { Link } from "react-router-dom";

function MobileUserCard({ user, onDelete }) {
  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-5">

      {/* User Name */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-bold text-gray-800">
            {user.firstName} {user.lastName}
          </h2>

          <span
            className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-semibold ${
              user.role === "admin"
                ? "bg-green-100 text-green-700"
                : "bg-blue-100 text-blue-700"
            }`}
          >
            {user.role === "admin" ? "Admin" : "User"}
          </span>
        </div>
      </div>

      {/* Email */}
      <div className="mb-3">
        <p className="text-xs text-gray-500">Email</p>

        <p className="text-gray-700 break-all">
          {user.email}
        </p>
      </div>

      {/* Phone */}
      <div className="mb-5">
        <p className="text-xs text-gray-500">Phone</p>

        <p className="text-gray-700">
          {user.phone}
        </p>
      </div>

      {/* Buttons */}
      <div className="grid grid-cols-2 gap-3">

        <Link to={`/users/${user.id}`}>
          <button className="w-full bg-sky-500 hover:bg-sky-600 text-white py-2 rounded-lg font-medium">
            View
          </button>
        </Link>

        <Link to={`/users/edit/${user.id}`}>
          <button className="w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg font-medium">
            Edit
          </button>
        </Link>

      </div>

      <button
        onClick={() => onDelete(user.id)}
        className="w-full mt-3 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg font-medium"
      >
        Delete
      </button>

    </div>
  );
}

export default MobileUserCard;