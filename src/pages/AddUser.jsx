import { useState } from "react";
import { useNavigate } from "react-router-dom";
import UserForm from "../components/UserForm";
import { addUser } from "../services/api";

function AddUser() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (formData) => {
    try {
      setLoading(true);

      // Dummy API Call
      await addUser(formData);

      // LocalStorage मधील जुने users
      const localUsers =
        JSON.parse(localStorage.getItem("users")) || [];

      // नवीन user
      const newUser = {
        id: Date.now(),
        ...formData,
      };

      // Add करा
      localUsers.push(newUser);

      // Save करा
      localStorage.setItem(
        "users",
        JSON.stringify(localUsers)
      );

      alert("User Added Successfully");

      navigate("/users");
    } catch (error) {
      alert("Failed to Add User");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-5">
      <UserForm
        initialData={{}}
        onSubmit={handleSubmit}
        loading={loading}
      />
    </div>
  );
}

export default AddUser;