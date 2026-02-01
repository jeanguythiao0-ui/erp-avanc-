import React, { useEffect, useState } from "react";
import API from "../../api";
import { useParams, useNavigate, Link } from "react-router-dom";

export default function FournisseurDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [fournisseur, setFournisseur] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    API.get(`/fournisseurs/${id}/`)
      .then((res) => {
        setFournisseur(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Erreur lors du chargement du fournisseur");
        setLoading(false);
      });
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer ce fournisseur ?")) return;
    
    try {
      await API.delete(`/fournisseurs/${id}/`);
      navigate("/fournisseurs");
    } catch (err) {
      console.error(err);
      alert("Erreur lors de la suppression du fournisseur");
    }
  };

  if (loading) return <div style={{ padding: 20 }}>Chargement...</div>;
  if (error) return <div style={{ padding: 20, color: "red" }}>{error}</div>;
  if (!fournisseur) return <div style={{ padding: 20 }}>Fournisseur introuvable</div>;

  return (
    <div style={{ padding: 20 }}>
      <h2>Détails Fournisseur</h2>

      <div style={{ marginBottom: 20 }}>
        <p><b>ID :</b> {fournisseur.id}</p>
        <p><b>Nom :</b> {fournisseur.nom}</p>
        <p><b>Email :</b> {fournisseur.email || "N/A"}</p>
        <p><b>Téléphone :</b> {fournisseur.telephone || "N/A"}</p>
        <p><b>Adresse :</b> {fournisseur.adresse || "N/A"}</p>
        {fournisseur.date_creation && (
          <p><b>Créé le :</b> {new Date(fournisseur.date_creation).toLocaleDateString()}</p>
        )}
      </div>

      <div style={{ display: "flex", gap: 10 }}>
        <Link to={`/fournisseurs/edit/${id}`}>
          <button>✏️ Modifier</button>
        </Link>
        <button onClick={handleDelete} style={{ backgroundColor: "#dc3545", color: "white" }}>
          🗑️ Supprimer
        </button>
        <button onClick={() => navigate("/fournisseurs")}>
          ← Retour à la liste
        </button>
      </div>
    </div>
  );
}