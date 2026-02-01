import React, { useEffect, useState } from "react";
import API from "../../api";
import { Link } from "react-router-dom";

export default function AchatList() {
  const [achats, setAchats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    API.get("/achats/")
      .then((res) => {
        setAchats(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Erreur lors du chargement des achats");
        setLoading(false);
      });
  }, []);

  if (loading) return <div style={{ padding: 20 }}>Chargement...</div>;
  if (error) return <div style={{ padding: 20, color: "red" }}>{error}</div>;

  return (
    <div style={{ padding: 20 }}>
      <h2>Liste des Achats</h2>

      <Link to="/achats/new">
        <button>+ Ajouter Achat</button>
      </Link>

      {achats.length === 0 ? (
        <p>Aucun achat enregistré.</p>
      ) : (
        <ul>
          {achats.map((a) => (
            <li key={a.id}>
              <Link to={`/achats/${a.id}`}>
                Achat #{a.id} - Fournisseur: {a.fournisseur_nom || a.fournisseur} - 
                Produit: {a.produit_nom || a.produit} - 
                Quantité: {a.quantite} - 
                Total: {a.prix_total} FCFA
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}