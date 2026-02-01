import React from "react";

export default function Card({ children, title, actions }) {
  const styles = {
    card: {
      backgroundColor: "white",
      padding: 25,
      borderRadius: 12,
      boxShadow: "0 4px 6px rgba(0,0,0,0.07)",
      marginBottom: 20,
    },
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 20,
      borderBottom: "2px solid #f1f5f9",
      paddingBottom: 15,
    },
    title: {
      fontSize: 22,
      fontWeight: "600",
      color: "#1e293b",
      margin: 0,
    },
  };

  return (
    <div style={styles.card}>
      {title && (
        <div style={styles.header}>
          <h2 style={styles.title}>{title}</h2>
          {actions && <div>{actions}</div>}
        </div>
      )}
      {children}
    </div>
  );
}