import { Link } from "react-router-dom";

function UserCard({ user, onDelete }) {
  return (
    <tr className="border-b border-gray-200 hover:bg-gray-50 transition duration-200">

      {/* Name */}
      <td className="px-6 py-4 whitespace-nowrap">
        <div>
          <h3 className="font-semibold text-gray-800">
            {user.firstName} {user.lastName}
          </h3>
        </div>
      </td>

      {/* Email */}
      <td className="px-6 py-4 whitespace-nowrap">
        <span className="text-gray-600 text-sm">
          {user.email}
        </span>
      </td>

      {/* Phone */}
      <td className="px-6 py-4 whitespace-nowrap">
        <span className="text-gray-600 text-sm">
          {user.phone}
        </span>
      </td>

      {/* Role */}
      <td className="px-6 py-4 text-center whitespace-nowrap">
        <span
          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
            user.role === "admin"
              ? "bg-green-100 text-green-700"
              : "bg-blue-100 text-blue-700"
          }`}
        >
          {user.role === "admin" ? "Admin" : "User"}
        </span>
      </td>

      {/* Actions */}
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="flex justify-center gap-2">

          <Link to={`/users/${user.id}`}>
            <button className="px-4 py-2 bg-sky-500 hover:bg-sky-600 text-white rounded-lg text-sm font-medium transition-all duration-200 shadow-sm">
              View
            </button>
          </Link>

          <Link to={`/users/edit/${user.id}`}>
            <button className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg text-sm font-medium transition-all duration-200 shadow-sm">
              Edit
            </button>
          </Link>

          <button
            onClick={() => onDelete(user.id)}
            className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg text-sm font-medium transition-all duration-200 shadow-sm"
          >
            Delete
          </button>

        </div>
      </td>

    </tr>
  );
}

export default UserCard;