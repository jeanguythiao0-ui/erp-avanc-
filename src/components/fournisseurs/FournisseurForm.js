import React, { useState } from "react";
import API from "../../api";
import { useNavigate } from "react-router-dom";

export default function FournisseurForm() {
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
      setError("Le nom du fournisseur est obligatoire");
      setLoading(false);
      return;
    }

    try {
      await API.post("/fournisseurs/", {
        nom: nom.trim(),
        email: email.trim(),
        telephone: telephone.trim(),
        adresse: adresse.trim(),
      });
      navigate("/fournisseurs");
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.detail || 
        "Erreur lors de l'ajout du fournisseur"
      );
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Ajouter Fournisseur</h2>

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
          {loading ? "Enregistrement..." : "Enregistrer"}
        </button>
        {" "}
        <button type="button" onClick={() => navigate("/fournisseurs")}>
          Annuler
        </button>
      </form>
    </div>
  );
}