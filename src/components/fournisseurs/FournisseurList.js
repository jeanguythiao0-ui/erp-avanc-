import React, { useEffect, useState } from "react";
import API from "../../api";
import { Link } from "react-router-dom";

export default function FournisseurList() {
  const [fournisseurs, setFournisseurs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    API.get("/fournisseurs/")
      .then((res) => {
        setFournisseurs(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Erreur lors du chargement des fournisseurs");
        setLoading(false);
      });
  }, []);

  if (loading) return <div style={{ padding: 20 }}>Chargement...</div>;
  if (error) return <div style={{ padding: 20, color: "red" }}>{error}</div>;

  return (
    <div style={{ padding: 20 }}>
      <h2>Liste des Fournisseurs</h2>

      <Link to="/fournisseurs/new">
        <button>+ Ajouter Fournisseur</button>
      </Link>

      {fournisseurs.length === 0 ? (
        <p>Aucun fournisseur disponible.</p>
      ) : (
        <ul>
          {fournisseurs.map((f) => (
            <li key={f.id}>
              <Link to={`/fournisseurs/${f.id}`}>
                {f.nom} - {f.telephone} - {f.email || "N/A"}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}