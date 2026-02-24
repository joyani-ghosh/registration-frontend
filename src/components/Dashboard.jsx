import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    toast.info("Logged out successfully");
    navigate("/");
  };


  const initials = `${user?.firstName?.charAt(0) || ""}${user?.lastName?.charAt(0) || ""}`;

  return (
    <div className="dash-wrapper">
      <div className="glow-blob top-left" style={{ opacity: 0.1 }}></div>
      <div className="glow-blob bottom-right" style={{ opacity: 0.1 }}></div>

      <div className="dash-card">
        <h1 className="dash-title">Dashboard</h1>
        
      
        <div className="user-avatar">{initials}</div>
        
        <div className="user-info">
          <h2 className="user-name">
            {user?.firstName} {user?.lastName}
          </h2>
          <p className="user-email">{user?.email}</p>
        </div>

        <button onClick={handleLogout} className="btn-logout">
          Logout
        </button>
      </div>
    </div>
  );
}

export default Dashboard;