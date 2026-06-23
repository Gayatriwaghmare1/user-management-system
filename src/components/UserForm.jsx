import { useState } from "react";

function UserForm({ initialData = {}, onSubmit, loading }) {
  const [formData, setFormData] = useState({
    firstName: initialData.firstName || "",
    lastName: initialData.lastName || "",
    email: initialData.email || "",
    phone: initialData.phone || "",
    role: initialData.role || "user",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    let err = {};

    if (formData.firstName.trim().length < 3)
      err.firstName = "Minimum 3 characters";

    if (!formData.lastName.trim())
      err.lastName = "Last Name is required";

    if (!/\S+@\S+\.\S+/.test(formData.email))
      err.email = "Enter valid email";

    if (!/^\d{10}$/.test(formData.phone))
      err.phone = "Phone must be 10 digits";

    setErrors(err);

    return Object.keys(err).length === 0;
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {
      onSubmit(formData);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center px-4">
      <div className="bg-white shadow-xl rounded-xl p-4 w-full max-w-lg m-10">
        <h2 className="text-3xl p-4 font-bold text-center mb-8 text-blue-600">
          Add New User
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* First Name */}
          <div >
            <label className="block mb-1  font-medium mx-5">
              First Name
            </label>

            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              placeholder="Enter First Name"
              className="w-full border rounded-lg px-2 py-1 focus:outline-none focus:ring-1 focus:ring-black-200 "
            />

            {errors.firstName && (
              <p className="text-red-500 text-sm mt-1">
                {errors.firstName}
              </p>
            )}
          </div>

          {/* Last Name */}
          <div>
            <label className="block mb-1 font-medium">
              Last Name
            </label>

            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              placeholder="Enter Last Name"
              className="w-full border rounded-lg px-2 py-1 "
            />

            {errors.lastName && (
              <p className="text-red-500 text-sm mt-1">
                {errors.lastName}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block mb-1 font-medium">
              Email
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter Email"
              className="w-full border rounded-lg px-2 py-1"
            />

            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email}
              </p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label className="block mb-1 font-medium">
              Phone
            </label>

            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="9876543210"
              className="w-full border rounded-lg px-2 py-1"
            />

            {errors.phone && (
              <p className="text-red-500 text-sm mt-1">
                {errors.phone}
              </p>
            )}
          </div>

          {/* Role */}
          <div>
            <label className="block mb-1 font-medium">
              Role
            </label>

            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full border rounded-lg px-2 py-1"
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition disabled:bg-gray-400"
          >
            {loading ? "Please Wait..." : "Submit"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default UserForm;