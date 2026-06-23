import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        background: "#2563eb",
        padding: "15px 30px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <h2 style={{ color: "#fff" }}>User Management</h2>

      <div>
        <Link
          to="/users"
          style={{
            color: "#fff",
            textDecoration: "none",
            marginRight: "20px",
            fontWeight: "bold",
          }}
        >
          Users
        </Link>

        <Link
          to="/users/add"
          style={{
            color: "#fff",
            textDecoration: "none",
            fontWeight: "bold",
          }}
        >
          Add User
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;