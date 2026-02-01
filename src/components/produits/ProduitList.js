import React, { useEffect, useState } from "react";
import API from "../../api";
import { Link } from "react-router-dom";

export default function ProduitList() {
  const [produits, setProduits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    API.get("/produits/")
      .then((res) => {
        setProduits(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Erreur lors du chargement des produits");
        setLoading(false);
      });
  }, []);

  if (loading) return <div style={{ padding: 20 }}>Chargement...</div>;
  if (error) return <div style={{ padding: 20, color: "red" }}>{error}</div>;

  return (
    <div style={{ padding: 20 }}>
      <h2>Liste des produits</h2>

      <Link to="/produits/new">
        <button>+ Ajouter Produit</button>
      </Link>

      {produits.length === 0 ? (
        <p>Aucun produit disponible.</p>
      ) : (
        <ul>
          {produits.map((p) => (
            <li key={p.id}>
              <Link to={`/produits/${p.id}`}>
                {p.nom} - Stock: {p.quantite_stock}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}