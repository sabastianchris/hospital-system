import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../utils/auth";

function Login() {
  const [formData, setFormData] = useState({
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

  const handleLogin = (e) => {
    e.preventDefault();

    const success = loginUser(formData.email, formData.password);

    if (success) {
      navigate("/dashboard");
    } else {
      alert("Invalid email or password");
    }
  };

  return (
  <div className="d-flex justify-content-center align-items-center" style={{ height: "100vh", background: "#f4f6f9" }}>
    
    <div className="card shadow-lg border-0 p-4" style={{ width: "380px", borderRadius: "15px" }}>
      
      <h3 className="text-center mb-4">🏥 Medistar Login</h3>

      <form onSubmit={handleLogin}>
        <input
          type="email"
          name="email"
          className="form-control mb-3"
          placeholder="Email address"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          className="form-control mb-3"
          placeholder="Password"
          onChange={handleChange}
        />

        <button className="btn btn-primary w-100 py-2 rounded">
          Sign In
        </button>
      </form>

      <p className="text-center mt-3" style={{ fontSize: "14px" }}>
        Don't have an account? <a href="/register">Register</a>
      </p>

    </div>

  </div>
);
  
}

export default Login;