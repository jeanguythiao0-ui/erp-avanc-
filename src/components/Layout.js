import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

export default function Layout({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const handleLogout = () => {
    if (window.confirm("Voulez-vous vraiment vous déconnecter ?")) {
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
      navigate("/");
    }
  };

  const menuItems = [
    { path: "/dashboard", icon: "📊", label: "Dashboard" },
    { path: "/produits", icon: "📦", label: "Produits" },
    { path: "/clients", icon: "👥", label: "Clients" },
    { path: "/fournisseurs", icon: "🏢", label: "Fournisseurs" },
    { path: "/achats", icon: "📥", label: "Achats" },
    { path: "/ventes", icon: "💰", label: "Ventes" },
  ];

  const isActive = (path) => {
    return location.pathname.startsWith(path);
  };

  const styles = {
    container: {
      display: "flex",
      minHeight: "100vh",
      backgroundColor: "#f5f7fa",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    },
    sidebar: {
      width: sidebarCollapsed ? 80 : 280,
      backgroundColor: "#1e293b",
      color: "white",
      padding: 20,
      transition: "width 0.3s ease",
      display: "flex",
      flexDirection: "column",
      boxShadow: "2px 0 10px rgba(0,0,0,0.1)",
      position: "fixed",
      height: "100vh",
      overflowY: "auto",
      zIndex: 1000,
    },
    main: {
      flex: 1,
      marginLeft: sidebarCollapsed ? 80 : 280,
      transition: "margin-left 0.3s ease",
      padding: 30,
      minHeight: "100vh",
    },
    logo: {
      fontSize: sidebarCollapsed ? 20 : 24,
      fontWeight: "bold",
      marginBottom: 30,
      color: "#3b82f6",
      textAlign: sidebarCollapsed ? "center" : "left",
    },
    navLink: {
      display: "flex",
      alignItems: "center",
      gap: 15,
      padding: "12px 15px",
      color: "white",
      textDecoration: "none",
      borderRadius: 8,
      marginBottom: 8,
      transition: "all 0.3s ease",
    },
    toggleBtn: {
      backgroundColor: "#334155",
      border: "none",
      color: "white",
      padding: 8,
      borderRadius: 6,
      cursor: "pointer",
      marginBottom: 20,
      fontSize: 16,
    },
    logoutBtn: {
      width: "100%",
      padding: 12,
      backgroundColor: "#ef4444",
      color: "white",
      border: "none",
      borderRadius: 8,
      cursor: "pointer",
      fontSize: 14,
      fontWeight: "600",
      transition: "background-color 0.3s ease",
      marginTop: "auto",
    },
  };

  return (
    <div style={styles.container}>
      {/* Sidebar */}
      <aside style={styles.sidebar}>
        <button style={styles.toggleBtn} onClick={() => setSidebarCollapsed(!sidebarCollapsed)}>
          {sidebarCollapsed ? "☰" : "←"}
        </button>

        <div style={styles.logo}>
          {sidebarCollapsed ? "ERP" : "🏪 ERP Sen Trade"}
        </div>

        <nav style={{ flex: 1 }}>
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              style={{
                ...styles.navLink,
                backgroundColor: isActive(item.path) ? "#334155" : "transparent",
              }}
              onMouseEnter={(e) => {
                if (!isActive(item.path)) {
                  e.currentTarget.style.backgroundColor = "#334155";
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive(item.path)) {
                  e.currentTarget.style.backgroundColor = "transparent";
                }
              }}
            >
              <span style={{ fontSize: 20 }}>{item.icon}</span>
              {!sidebarCollapsed && <span>{item.label}</span>}
            </Link>
          ))}
        </nav>

        <button 
          style={styles.logoutBtn} 
          onClick={handleLogout}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "#dc2626"}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "#ef4444"}
        >
          🚪 {!sidebarCollapsed && "Déconnexion"}
        </button>
      </aside>

      {/* Main Content */}
      <main style={styles.main}>
        {children}
      </main>
    </div>
  );
}