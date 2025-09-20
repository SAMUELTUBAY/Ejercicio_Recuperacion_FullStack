import { Outlet, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div>
      <Navbar onLogout={handleLogout} />
      <Outlet />
    </div>
  );
}