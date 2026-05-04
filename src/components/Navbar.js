import { Link } from "react-router-dom";

function Navbar() {

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  const user = localStorage.getItem("user");

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container">

        {/* Logo */}
        <Link className="navbar-brand" to="/">
          Medistar Hospital
        </Link>

        {/* Links */}
        <div>
          <Link className="btn btn-light me-2" to="/">Home</Link>
          <Link className="btn btn-light me-2" to="/dashboard">Dashboard</Link>
          <Link className="btn btn-light me-2" to="/patients">Patients</Link>
          <Link className="btn btn-light me-2" to="/doctors">Doctors</Link>

          {/* Conditional rendering */}
          {!user ? (
            <>
              <Link className="btn btn-warning me-2" to="/login">Login</Link>
              <Link className="btn btn-success" to="/register">Register</Link>
            </>
          ) : (
            <button className="btn btn-danger" onClick={handleLogout}>
              Logout
            </button>
          )}
        </div>

      </div>
    </nav>
  );
}

export default Navbar;