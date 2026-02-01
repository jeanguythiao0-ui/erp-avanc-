import React, { useEffect, useState } from "react";
import API from "../../api";
import { useParams, useNavigate } from "react-router-dom";

export default function VenteDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [vente, setVente] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    API.get(`/ventes/${id}/`)
      .then((res) => {
        setVente(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Erreur lors du chargement de la vente");
        setLoading(false);
      });
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer cette vente ?")) return;
    
    try {
      await API.delete(`/ventes/${id}/`);
      navigate("/ventes");
    } catch (err) {
      console.error(err);
      alert("Erreur lors de la suppression de la vente");
    }
  };

  if (loading) return <div style={{ padding: 20 }}>Chargement...</div>;
  if (error) return <div style={{ padding: 20, color: "red" }}>{error}</div>;
  if (!vente) return <div style={{ padding: 20 }}>Vente introuvable</div>;

  return (
    <div style={{ padding: 20 }}>
      <h2>Détails Vente #{vente.id}</h2>

      <div style={{ marginBottom: 20 }}>
        <p><b>Client :</b> {vente.client_nom || `ID: ${vente.client}`}</p>
        <p><b>Produit :</b> {vente.produit_nom || `ID: ${vente.produit}`}</p>
        <p><b>Quantité :</b> {vente.quantite} unités</p>
        <p><b>Prix total :</b> {vente.prix_total} FCFA</p>
        {vente.date_vente && (
          <p><b>Date de vente :</b> {new Date(vente.date_vente).toLocaleString('fr-FR')}</p>
        )}
      </div>

      <div style={{ display: "flex", gap: 10 }}>
        <button onClick={handleDelete} style={{ backgroundColor: "#dc3545", color: "white" }}>
          🗑️ Supprimer
        </button>
        <button onClick={() => navigate("/ventes")}>
          ← Retour à la liste
        </button>
      </div>
    </div>
  );
}