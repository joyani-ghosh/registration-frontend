import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "./Auth.css"; 

function Auth() {
  const [isLogin, setIsLogin] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "", lastName: "", email: "", password: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const BASE_URL = "https://RegistrationForm-env.eba-zt7htwrh.ap-south-1.elasticbeanstalk.com/api";

const handleSubmit = async (e) => {
  e.preventDefault();

  const url = isLogin 
    ? `${BASE_URL}/login`
    : `${BASE_URL}/register`;

  try {
    const response = await axios.post(url, formData);

    if (isLogin) {
      localStorage.setItem("user", JSON.stringify(response.data));
      toast.success("Welcome back! 🎉");
      setTimeout(() => navigate("/dashboard"), 1500);
    } else {
      toast.success("Account created! Please login. ✅");
      setIsLogin(true);
    }

  } catch (error) {
    toast.error(error.response?.data || "Error occurred ❌");
  }
};

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h2 className="auth-title">{isLogin ? "Login" : "Registration Form"}</h2>
        <p className="auth-subtitle">
          {isLogin ? "Access your dashboard" : "Register Now"}
        </p>

        <form onSubmit={handleSubmit} className="form-group">
          {!isLogin && (
            <div className="input-row" style={{ display: 'flex', gap: '12px' }}>
              <input 
                type="text" 
                name="firstName" 
                placeholder="First Name" 
                className="auth-input" 
                onChange={handleChange} 
                required 
              />
              <input 
                type="text" 
                name="lastName" 
                placeholder="Last Name" 
                className="auth-input" 
                onChange={handleChange} 
                required 
              />
            </div>
          )}
          <input 
            type="email" 
            name="email" 
            placeholder="Email Address" 
            className="auth-input" 
            onChange={handleChange} 
            required 
          />
          <input 
            type="password" 
            name="password" 
            placeholder="Password" 
            className="auth-input" 
            onChange={handleChange} 
            required 
          />
          
          <button type="submit" className="btn-primary">
            {isLogin ? "Login" : "Create Account"}
          </button>
        </form>

        
        <button className="switch-btn" onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? "New here? " : "Already have an account? "}
          <span>{isLogin ? "Register" : "Login"}</span>
        </button>
      </div>
    </div>
  );
}

export default Auth;