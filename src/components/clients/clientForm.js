import React, { useState } from "react";
import API from "../../api";
import { useNavigate } from "react-router-dom";

export default function ClientForm() {
  const navigate = useNavigate();
  
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [telephone, setTelephone] = useState("");
  const [adresse, setAdresse] = useState("");
  
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Validation basique
    if (!nom.trim()) {
      setError("Le nom du client est obligatoire");
      setLoading(false);
      return;
    }

    try {
      await API.post("/clients/", {
        nom: nom.trim(),
        email: email.trim(),
        telephone: telephone.trim(),
        adresse: adresse.trim(),
      });
      navigate("/clients");
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.detail || 
        "Erreur lors de la création du client"
      );
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Ajouter un Client</h2>

      {error && <div style={{ color: "red", marginBottom: 15 }}>{error}</div>}

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nom *"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          required
        />
        <br /><br />
        
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br /><br />
        
        <input
          type="text"
          placeholder="Téléphone"
          value={telephone}
          onChange={(e) => setTelephone(e.target.value)}
        />
        <br /><br />
        
        <textarea
          placeholder="Adresse"
          value={adresse}
          onChange={(e) => setAdresse(e.target.value)}
          rows="3"
        />
        <br /><br />
        
        <button type="submit" disabled={loading}>
          {loading ? "Enregistrement..." : "Ajouter"}
        </button>
        {" "}
        <button type="button" onClick={() => navigate("/clients")}>
          Annuler
        </button>
      </form>
    </div>
  );
}