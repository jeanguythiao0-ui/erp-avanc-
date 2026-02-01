import React, { useEffect, useState } from "react";
import API from "../../api";
import { Link } from "react-router-dom";

export default function VenteList() {
  const [ventes, setVentes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    API.get("/ventes/")
      .then((res) => {
        setVentes(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Erreur lors du chargement des ventes");
        setLoading(false);
      });
  }, []);

  if (loading) return <div style={{ padding: 20 }}>Chargement...</div>;
  if (error) return <div style={{ padding: 20, color: "red" }}>{error}</div>;

  return (
    <div style={{ padding: 20 }}>
      <h2>Liste des Ventes</h2>

      <Link to="/ventes/new">
        <button>+ Ajouter Vente</button>
      </Link>

      {ventes.length === 0 ? (
        <p>Aucune vente enregistrée.</p>
      ) : (
        <ul>
          {ventes.map((v) => (
            <li key={v.id}>
              <Link to={`/ventes/${v.id}`}>
                Vente #{v.id} - Client: {v.client_nom || v.client} - 
                Produit: {v.produit_nom || v.produit} - 
                Quantité: {v.quantite} - 
                Total: {v.prix_total} FCFA
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}