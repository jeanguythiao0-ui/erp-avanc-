import React, { useEffect, useState } from "react";
import API from "../../api";
import { useParams, useNavigate, Link } from "react-router-dom";

export default function ProduitDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [produit, setProduit] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    API.get(`/produits/${id}/`)
      .then((res) => {
        setProduit(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Erreur lors du chargement du produit");
        setLoading(false);
      });
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer ce produit ?")) return;
    
    try {
      await API.delete(`/produits/${id}/`);
      navigate("/produits");
    } catch (err) {
      console.error(err);
      alert("Erreur lors de la suppression du produit");
    }
  };

  if (loading) return <div style={{ padding: 20 }}>Chargement...</div>;
  if (error) return <div style={{ padding: 20, color: "red" }}>{error}</div>;
  if (!produit) return <div style={{ padding: 20 }}>Produit introuvable</div>;

  return (
    <div style={{ padding: 20 }}>
      <h2>Détails Produit</h2>

      <div style={{ marginBottom: 20 }}>
        <p><b>Nom:</b> {produit.nom}</p>
        <p><b>Description:</b> {produit.description || "N/A"}</p>
        <p><b>Prix achat:</b> {produit.prix_achat} FCFA</p>
        <p><b>Prix vente:</b> {produit.prix_vente} FCFA</p>
        <p><b>Stock:</b> {produit.quantite_stock} unités</p>
        {produit.date_creation && (
          <p><b>Créé le:</b> {new Date(produit.date_creation).toLocaleDateString()}</p>
        )}
      </div>

      <div style={{ display: "flex", gap: 10 }}>
        <Link to={`/produits/edit/${id}`}>
          <button>✏️ Modifier</button>
        </Link>
        <button onClick={handleDelete} style={{ backgroundColor: "#dc3545", color: "white" }}>
          🗑️ Supprimer
        </button>
        <button onClick={() => navigate("/produits")}>
          ← Retour à la liste
        </button>
      </div>
    </div>
  );
}