import { NavLink } from "react-router-dom";
import { logoutUser } from "../utils/auth";

function Layout({ children }) {
  return (
    <div className="d-flex">

      {/* SIDEBAR */}
      <div
        className="bg-dark text-white p-3 shadow-lg d-flex flex-column"
        style={{ width: "260px", minHeight: "100vh" }}
      >
        <h4 className="text-center mb-4">Medistar</h4>

        <NavLink
  to="/dashboard"
  className={({ isActive }) =>
    "d-flex align-items-center gap-2 mb-3 p-2 rounded text-white text-decoration-none " +
    (isActive ? "bg-primary" : "hover-bg")
  }
>
  📊 Dashboard
</NavLink>

        <NavLink
          to="/patients"
          className={({ isActive }) =>
            "d-block mb-3 text-white " +
            (isActive ? "fw-bold text-warning" : "")
          }
        >
          🧑 Patients
        </NavLink>

        <NavLink
          to="/doctors"
          className={({ isActive }) =>
            "d-block mb-3 text-white " +
            (isActive ? "fw-bold text-warning" : "")
          }
        >
          🧑‍⚕️ Doctors
        </NavLink>
      </div>
      <NavLink
  to="/appointments"
  className={({ isActive }) =>
    "d-block mb-3 text-white " +
    (isActive ? "fw-bold text-warning" : "")
  }
>
  📅 Appointments
</NavLink>

      {/* MAIN SECTION */}
      <div style={{ width: "100%" }}>

        {/* HEADER */}
        <div className="bg-light p-3 shadow-sm d-flex justify-content-between">
          <h5>Hospital Dashboard</h5>

          <button
            className="btn btn-danger btn-sm"
            onClick={() => {
              logoutUser();
              window.location.href = "/login";
            }}
          >
            Logout
          </button>
        </div>

        {/* PAGE CONTENT */}
        <div className="p-4 bg-light" style={{ minHeight: "100vh" }}>
          <div className="container-fluid">
            {children}
          </div>
        </div>

      </div>
    </div>
  );
}

export default Layout;