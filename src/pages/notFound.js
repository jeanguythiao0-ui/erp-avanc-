import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div style={{ padding: 20 }}>
      <h2>404 - Page introuvable</h2>
      <Link to="/dashboard">Retour Dashboard</Link>
    </div>
  );
}
