import React, { useEffect, useState } from "react";
import API from "../../api";
import { useParams, useNavigate, Link } from "react-router-dom";

export default function ClientDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [client, setClient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    API.get(`/clients/${id}/`)
      .then((res) => {
        setClient(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Erreur lors du chargement du client");
        setLoading(false);
      });
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer ce client ?")) return;
    
    try {
      await API.delete(`/clients/${id}/`);
      navigate("/clients");
    } catch (err) {
      console.error(err);
      alert("Erreur lors de la suppression du client");
    }
  };

  if (loading) return <div style={{ padding: 20 }}>Chargement...</div>;
  if (error) return <div style={{ padding: 20, color: "red" }}>{error}</div>;
  if (!client) return <div style={{ padding: 20 }}>Client introuvable</div>;

  return (
    <div style={{ padding: 20 }}>
      <h2>Détails du Client</h2>

      <div style={{ marginBottom: 20 }}>
        <p><strong>Nom :</strong> {client.nom}</p>
        <p><strong>Email :</strong> {client.email || "N/A"}</p>
        <p><strong>Téléphone :</strong> {client.telephone || "N/A"}</p>
        <p><strong>Adresse :</strong> {client.adresse || "N/A"}</p>
        {client.date_creation && (
          <p><strong>Créé le :</strong> {new Date(client.date_creation).toLocaleDateString()}</p>
        )}
      </div>

      <div style={{ display: "flex", gap: 10 }}>
        <Link to={`/clients/edit/${id}`}>
          <button>✏️ Modifier</button>
        </Link>
        <button onClick={handleDelete} style={{ backgroundColor: "#dc3545", color: "white" }}>
          🗑️ Supprimer
        </button>
        <button onClick={() => navigate("/clients")}>
          ← Retour à la liste
        </button>
      </div>
    </div>
  );
}