import { NavLink, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div style={styles.navbar}>
      <div style={styles.brand}>Crowd Management System</div>

      <div style={styles.links}>
        <NavLink
          to="/dashboard"
          style={({ isActive }) =>
            isActive ? styles.activeLink : styles.link
          }
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/entries"
          style={({ isActive }) =>
            isActive ? styles.activeLink : styles.link
          }
        >
          Entries
        </NavLink>

        <button style={styles.logout} onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}

const styles = {
  navbar: {
    height: "60px",
    backgroundColor: "#121212",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 30px",
    borderBottom: "1px solid #2b2b2b",
  },
  brand: {
    color: "#fff",
    fontSize: "18px",
    fontWeight: "bold",
  },
  links: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
  },
  link: {
    color: "#bbb",
    textDecoration: "none",
    fontSize: "15px",
  },
  activeLink: {
    color: "#fff",
    fontWeight: "bold",
    textDecoration: "none",
    borderBottom: "2px solid #4ade80",
    paddingBottom: "4px",
  },
  logout: {
    backgroundColor: "#2b2b2b",
    color: "#fff",
    border: "none",
    padding: "6px 12px",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default Navbar;
