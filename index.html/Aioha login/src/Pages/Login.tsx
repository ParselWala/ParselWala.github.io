import React, { useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../Context/AuthContext";
import { useNavigate } from "react-router-dom";
import "../index.css";
import shopping from "../assets/shopping.png";

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const authContext = useContext(AuthContext);
  const navigate = useNavigate();

  if (!authContext) return null;
  const { login } = authContext;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:5000/auth/login", {
        email,
        password,
      });

      if (response.data.success) {
        // ✅ Construct user object from backend response
        const userData = {
          id: response.data.user.id,
          name: response.data.user.name,
          email: response.data.user.email,
          isAdmin: response.data.user.isAdmin || false,
        };

        // ✅ Pass userData (not email, password)
        login(userData);

        alert("🎉 Login successful!");
        navigate("/"); // Redirect to Home
      } else {
        alert("❌ Login failed");
      }
    } catch (error) {
      alert("⚠️ Server error, please try again later");
      console.error(error);
    }
  };

  return (
    <div className="login-container">
      <div className="login-left">
        <img
          src={shopping}
          alt="Shopping"
          className="login-image"
        />
      </div>
      <div className="login-right">
        <h2>Login</h2>
        <p>Get access to your Orders, Wishlist and Recommendations</p>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <div className="login-buttons">
            <button type="submit" className="btn-login">
              Login
            </button>
            <button type="button" className="btn-signup">
              Sign Up
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
