import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api";

export default function Dashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    totalVentes: 0,
    totalAchats: 0,
    totalClients: 0,
    totalFournisseurs: 0,
    totalProduits: 0,
    chiffreAffaires: 0,
    produitsStockFaible: 0,
  });

  const [recentVentes, setRecentVentes] = useState([]);
  const [produitsPopulaires, setProduitsPopulaires] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const handleLogout = () => {
    if (window.confirm("Voulez-vous vraiment vous déconnecter ?")) {
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
      navigate("/");
    }
  };

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);

        const [ventes, achats, clients, fournisseurs, produits] = await Promise.all([
          API.get("/ventes/"),
          API.get("/achats/"),
          API.get("/clients/"),
          API.get("/fournisseurs/"),
          API.get("/produits/"),
        ]);

        // Calcul du chiffre d'affaires
        const ca = ventes.data.reduce((sum, v) => sum + parseFloat(v.prix_total || 0), 0);

        // Produits avec stock faible (< 10)
        const stockFaible = produits.data.filter(p => p.quantite_stock < 10).length;

        setStats({
          totalVentes: ventes.data.length,
          totalAchats: achats.data.length,
          totalClients: clients.data.length,
          totalFournisseurs: fournisseurs.data.length,
          totalProduits: produits.data.length,
          chiffreAffaires: ca,
          produitsStockFaible: stockFaible,
        });

        setRecentVentes(ventes.data.slice(0, 5));

        // Top 5 produits (par nombre de ventes)
        const produitCount = {};
        ventes.data.forEach(v => {
          const key = v.produit_nom || v.produit;
          produitCount[key] = (produitCount[key] || 0) + 1;
        });
        const topProduits = Object.entries(produitCount)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 5)
          .map(([nom, count]) => ({ nom, count }));
        setProduitsPopulaires(topProduits);

      } catch (err) {
        console.error("Erreur chargement dashboard:", err);
        setError("Impossible de charger les données du dashboard.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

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
      backgroundColor: "transparent",
    },
    navLinkHover: {
      backgroundColor: "#334155",
      transform: "translateX(5px)",
    },
    main: {
      flex: 1,
      padding: 30,
      overflowY: "auto",
    },
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 30,
    },
    title: {
      fontSize: 32,
      fontWeight: "600",
      color: "#1e293b",
      margin: 0,
    },
    statsGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
      gap: 20,
      marginBottom: 30,
    },
    statCard: {
      backgroundColor: "white",
      padding: 25,
      borderRadius: 12,
      boxShadow: "0 4px 6px rgba(0,0,0,0.07)",
      transition: "transform 0.3s ease, box-shadow 0.3s ease",
      cursor: "pointer",
    },
    statCardHover: {
      transform: "translateY(-5px)",
      boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
    },
    statIcon: {
      width: 50,
      height: 50,
      borderRadius: 12,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 24,
      marginBottom: 15,
    },
    statLabel: {
      fontSize: 14,
      color: "#64748b",
      marginBottom: 8,
      fontWeight: "500",
    },
    statValue: {
      fontSize: 28,
      fontWeight: "bold",
      color: "#1e293b",
      margin: 0,
    },
    card: {
      backgroundColor: "white",
      padding: 25,
      borderRadius: 12,
      boxShadow: "0 4px 6px rgba(0,0,0,0.07)",
      marginBottom: 20,
    },
    cardTitle: {
      fontSize: 18,
      fontWeight: "600",
      color: "#1e293b",
      marginBottom: 20,
    },
    table: {
      width: "100%",
      borderCollapse: "collapse",
    },
    th: {
      textAlign: "left",
      padding: "12px 15px",
      borderBottom: "2px solid #e2e8f0",
      color: "#64748b",
      fontWeight: "600",
      fontSize: 14,
    },
    td: {
      padding: "15px",
      borderBottom: "1px solid #f1f5f9",
      color: "#475569",
    },
    badge: {
      display: "inline-block",
      padding: "4px 12px",
      borderRadius: 20,
      fontSize: 12,
      fontWeight: "600",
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
    toggleBtn: {
      backgroundColor: "#334155",
      border: "none",
      color: "white",
      padding: 8,
      borderRadius: 6,
      cursor: "pointer",
      marginBottom: 20,
    },
  };

  if (loading) {
    return (
      <div style={{ ...styles.container, alignItems: "center", justifyContent: "center" }}>
        <div style={{ textAlign: "center" }}>
          <div style={{
            border: "4px solid #f3f4f6",
            borderTop: "4px solid #3b82f6",
            borderRadius: "50%",
            width: 50,
            height: 50,
            animation: "spin 1s linear infinite",
            margin: "0 auto 20px",
          }}></div>
          <p style={{ color: "#64748b" }}>Chargement du dashboard...</p>
        </div>
      </div>
    );
  }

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
          <Link to="/dashboard" style={styles.navLink}>
            <span style={{ fontSize: 20 }}>📊</span>
            {!sidebarCollapsed && <span>Dashboard</span>}
          </Link>
          <Link to="/produits" style={styles.navLink}>
            <span style={{ fontSize: 20 }}>📦</span>
            {!sidebarCollapsed && <span>Produits</span>}
          </Link>
          <Link to="/clients" style={styles.navLink}>
            <span style={{ fontSize: 20 }}>👥</span>
            {!sidebarCollapsed && <span>Clients</span>}
          </Link>
          <Link to="/fournisseurs" style={styles.navLink}>
            <span style={{ fontSize: 20 }}>🏢</span>
            {!sidebarCollapsed && <span>Fournisseurs</span>}
          </Link>
          <Link to="/achats" style={styles.navLink}>
            <span style={{ fontSize: 20 }}>📥</span>
            {!sidebarCollapsed && <span>Achats</span>}
          </Link>
          <Link to="/ventes" style={styles.navLink}>
            <span style={{ fontSize: 20 }}>💰</span>
            {!sidebarCollapsed && <span>Ventes</span>}
          </Link>
        </nav>

        <button style={styles.logoutBtn} onClick={handleLogout}>
          🚪 {!sidebarCollapsed && "Déconnexion"}
        </button>
      </aside>

      {/* Main Content */}
      <main style={styles.main}>
        {/* Header */}
        <div style={styles.header}>
          <h1 style={styles.title}>Tableau de bord</h1>
          <div style={{ color: "#64748b" }}>
            Bienvenue, <strong>Admin</strong> 👋
          </div>
        </div>

        {error && (
          <div style={{
            backgroundColor: "#fee2e2",
            color: "#dc2626",
            padding: 15,
            borderRadius: 8,
            marginBottom: 20,
          }}>
            {error}
          </div>
        )}

        {/* Stats Cards */}
        <div style={styles.statsGrid}>
          {/* Chiffre d'affaires */}
          <div style={styles.statCard}>
            <div style={{ ...styles.statIcon, backgroundColor: "#dbeafe" }}>
              💵
            </div>
            <div style={styles.statLabel}>Chiffre d'affaires</div>
            <p style={styles.statValue}>{stats.chiffreAffaires.toLocaleString()} FCFA</p>
            <div style={{ fontSize: 12, color: "#22c55e", marginTop: 5 }}>
              ↗ +12% ce mois
            </div>
          </div>

          {/* Ventes */}
          <div style={styles.statCard}>
            <div style={{ ...styles.statIcon, backgroundColor: "#d1fae5" }}>
              💰
            </div>
            <div style={styles.statLabel}>Total Ventes</div>
            <p style={styles.statValue}>{stats.totalVentes}</p>
            <div style={{ fontSize: 12, color: "#64748b", marginTop: 5 }}>
              Transactions réalisées
            </div>
          </div>

          {/* Produits */}
          <div style={styles.statCard}>
            <div style={{ ...styles.statIcon, backgroundColor: "#fef3c7" }}>
              📦
            </div>
            <div style={styles.statLabel}>Produits en stock</div>
            <p style={styles.statValue}>{stats.totalProduits}</p>
            {stats.produitsStockFaible > 0 && (
              <div style={{ fontSize: 12, color: "#ef4444", marginTop: 5 }}>
                ⚠️ {stats.produitsStockFaible} en rupture
              </div>
            )}
          </div>

          {/* Clients */}
          <div style={styles.statCard}>
            <div style={{ ...styles.statIcon, backgroundColor: "#e0e7ff" }}>
              👥
            </div>
            <div style={styles.statLabel}>Clients actifs</div>
            <p style={styles.statValue}>{stats.totalClients}</p>
            <div style={{ fontSize: 12, color: "#64748b", marginTop: 5 }}>
              Base de données
            </div>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20 }}>
          {/* Ventes récentes */}
          <div style={styles.card}>
            <h2 style={styles.cardTitle}>📈 Ventes récentes</h2>

            {recentVentes.length === 0 ? (
              <p style={{ color: "#94a3b8" }}>Aucune vente enregistrée.</p>
            ) : (
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>ID</th>
                    <th style={styles.th}>Client</th>
                    <th style={styles.th}>Produit</th>
                    <th style={styles.th}>Montant</th>
                    <th style={styles.th}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {recentVentes.map((v) => (
                    <tr key={v.id}>
                      <td style={styles.td}>#{v.id}</td>
                      <td style={styles.td}>{v.client_nom || v.client}</td>
                      <td style={styles.td}>{v.produit_nom || v.produit}</td>
                      <td style={styles.td}>
                        <strong>{parseFloat(v.prix_total).toLocaleString()} FCFA</strong>
                      </td>
                      <td style={styles.td}>
                        <Link
                          to={`/ventes/${v.id}`}
                          style={{ color: "#3b82f6", textDecoration: "none" }}
                        >
                          Voir →
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          {/* Produits populaires */}
          <div style={styles.card}>
            <h2 style={styles.cardTitle}>🔥 Top Produits</h2>

            {produitsPopulaires.length === 0 ? (
              <p style={{ color: "#94a3b8" }}>Aucune donnée disponible.</p>
            ) : (
              <div>
                {produitsPopulaires.map((p, index) => (
                  <div
                    key={index}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "12px 0",
                      borderBottom: index < produitsPopulaires.length - 1 ? "1px solid #f1f5f9" : "none",
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: "600", color: "#1e293b" }}>{p.nom}</div>
                      <div style={{ fontSize: 12, color: "#94a3b8" }}>{p.count} ventes</div>
                    </div>
                    <div
                      style={{
                        ...styles.badge,
                        backgroundColor: index === 0 ? "#fef3c7" : "#e0e7ff",
                        color: index === 0 ? "#92400e" : "#3730a3",
                      }}
                    >
                      #{index + 1}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}