import React, { useEffect, useState } from "react";
import API from "../../api";
import { useParams, useNavigate } from "react-router-dom";

export default function AchatDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [achat, setAchat] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    API.get(`/achats/${id}/`)
      .then((res) => {
        setAchat(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Erreur lors du chargement de l'achat");
        setLoading(false);
      });
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer cet achat ?")) return;
    
    try {
      await API.delete(`/achats/${id}/`);
      navigate("/achats");
    } catch (err) {
      console.error(err);
      alert("Erreur lors de la suppression de l'achat");
    }
  };

  if (loading) return <div style={{ padding: 20 }}>Chargement...</div>;
  if (error) return <div style={{ padding: 20, color: "red" }}>{error}</div>;
  if (!achat) return <div style={{ padding: 20 }}>Achat introuvable</div>;

  return (
    <div style={{ padding: 20 }}>
      <h2>Détails Achat #{achat.id}</h2>

      <div style={{ marginBottom: 20 }}>
        <p><b>Fournisseur :</b> {achat.fournisseur_nom || `ID: ${achat.fournisseur}`}</p>
        <p><b>Produit :</b> {achat.produit_nom || `ID: ${achat.produit}`}</p>
        <p><b>Quantité :</b> {achat.quantite} unités</p>
        <p><b>Prix total :</b> {achat.prix_total} FCFA</p>
        {achat.date_achat && (
          <p><b>Date d'achat :</b> {new Date(achat.date_achat).toLocaleString('fr-FR')}</p>
        )}
      </div>

      <div style={{ display: "flex", gap: 10 }}>
        <button onClick={handleDelete} style={{ backgroundColor: "#dc3545", color: "white" }}>
          🗑️ Supprimer
        </button>
        <button onClick={() => navigate("/achats")}>
          ← Retour à la liste
        </button>
      </div>
    </div>
  );
}