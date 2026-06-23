import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import UserForm from "../components/UserForm";
import { getUserById, updateUser } from "../services/api";
import Loader from "../components/Loader";

function EditUser() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      // प्रथम LocalStorage तपासा
      const localUsers =
        JSON.parse(localStorage.getItem("users")) || [];

      const localUser = localUsers.find(
        (u) => String(u.id) === String(id)
      );

      if (localUser) {
        setUser(localUser);
        setLoading(false);
        return;
      }

      // API मधून Fetch
      const data = await getUserById(id);
      setUser(data);
    } catch (error) {
      alert("Failed to Fetch User");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (formData) => {
    try {
      setLoading(true);

      // LocalStorage मध्ये User Update
      const localUsers =
        JSON.parse(localStorage.getItem("users")) || [];

      const index = localUsers.findIndex(
        (u) => String(u.id) === String(id)
      );

      if (index !== -1) {
        localUsers[index] = {
          ...localUsers[index],
          ...formData,
        };

        localStorage.setItem(
          "users",
          JSON.stringify(localUsers)
        );
      } else {
        // API User असल्यास API Update
        await updateUser(id, formData);
      }

      alert("User Updated Successfully");

      navigate("/users");
    } catch (error) {
      alert("Update Failed");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="p-5">
      <h2 className="text-2xl font-bold mb-5">
        Edit User
      </h2>

      <UserForm
        initialData={user}
        onSubmit={handleSubmit}
        loading={loading}
      />
    </div>
  );
}

export default EditUser;