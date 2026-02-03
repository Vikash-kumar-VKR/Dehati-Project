import { Navigate } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";

const AdminProtectedRoute = ({ children }) => {
  const { token, user } = useAuth();

  // ❌ Not logged in
  if (!token || !user) {
    return <Navigate to="/admin" replace />;
  }

  // ❌ Logged in but NOT admin
  if (user.role !== "ADMIN") {
    return <Navigate to="/" replace />;
  }

  // ✅ Admin verified
  return children;
};

export default AdminProtectedRoute;
