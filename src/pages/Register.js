import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../utils/auth";

function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleRegister = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.password) {
      alert("All fields required");
      return;
    }

    registerUser(formData);

    alert("Registered successfully");
    navigate("/login");
  };

  return (
  <div className="d-flex justify-content-center align-items-center" style={{ height: "100vh", background: "#f4f6f9" }}>

    <div className="card shadow-lg border-0 p-4" style={{ width: "380px", borderRadius: "15px" }}>

      <h3 className="text-center mb-4">Create Account</h3>

      <form onSubmit={handleRegister}>
        <input name="name" className="form-control mb-3" placeholder="Full Name" onChange={handleChange} />

        <input name="email" className="form-control mb-3" placeholder="Email" onChange={handleChange} />

        <input type="password" name="password" className="form-control mb-3" placeholder="Password" onChange={handleChange} />

        <button className="btn btn-success w-100 py-2 rounded">
          Register
        </button>
      </form>

      <p className="text-center mt-3" style={{ fontSize: "14px" }}>
        Already have an account? <a href="/login">Login</a>
      </p>

    </div>

  </div>
);

}

export default Register;