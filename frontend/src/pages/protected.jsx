import { useAuth } from "../context/AuthContext.jsx";
import { Outlet, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import Loading from "../Components/UI/Loading";
import Button from "../Components/UI/Button";

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { isAuthenticated, loading, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      navigate("/login", { replace: true });
    }
  }, [isAuthenticated, loading, navigate]);

  if (loading) {
    return <Loading />;
  }

  if (!isAuthenticated) return null;

  if (adminOnly && user?.role !== "admin") {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100vh",
          gap: "12px",
          fontFamily: "sans-serif",
        }}
      >
        <h1 style={{ fontSize: "4rem", fontWeight: "bold", color: "#e53e3e", margin: 0 }}>
          403
        </h1>
        <h2 style={{ fontSize: "1.4rem", color: "#1F2937", margin: 0 }}>
          Forbidden
        </h2>
        <p style={{ color: "#6B7280", textAlign: "center", maxWidth: "360px" }}>
          Admin access is required to open this page.
        </p>
        <Button
          type="button"
          onClick={() => navigate("/", { replace: true })}
          style={{
            marginTop: "8px",
            padding: "10px 24px",
            background: "#e53e3e",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "1rem",
          }}
        >
          Back to Home
        </Button>
      </div>
    );
  }

  return children ?? <Outlet />;
};

export default ProtectedRoute;
