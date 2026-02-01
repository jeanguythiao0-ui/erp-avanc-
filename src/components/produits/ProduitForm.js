import React, { useState } from "react";
import API from "../../api";
import { useNavigate } from "react-router-dom";

export default function ProduitForm() {
  const navigate = useNavigate();

  const [nom, setNom] = useState("");
  const [description, setDescription] = useState("");
  const [prix_achat, setPrixAchat] = useState("");
  const [prix_vente, setPrixVente] = useState("");
  const [quantite_stock, setQuantiteStock] = useState("");
  
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Validation basique
    if (!nom.trim()) {
      setError("Le nom du produit est obligatoire");
      setLoading(false);
      return;
    }

    try {
      await API.post("/produits/", {
        nom: nom.trim(),
        description: description.trim(),
        prix_achat: parseFloat(prix_achat) || 0,
        prix_vente: parseFloat(prix_vente) || 0,
        quantite_stock: parseInt(quantite_stock) || 0,
      });
      navigate("/produits");
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.detail || 
        "Erreur lors de la création du produit"
      );
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Ajouter Produit</h2>

      {error && <div style={{ color: "red", marginBottom: 15 }}>{error}</div>}

      <form onSubmit={handleSubmit}>
        <input 
          placeholder="Nom *" 
          value={nom} 
          onChange={(e) => setNom(e.target.value)} 
          required
        />
        <br /><br />
        
        <textarea 
          placeholder="Description" 
          value={description} 
          onChange={(e) => setDescription(e.target.value)}
          rows="3"
        />
        <br /><br />
        
        <input 
          type="number" 
          step="0.01"
          placeholder="Prix achat" 
          value={prix_achat} 
          onChange={(e) => setPrixAchat(e.target.value)} 
        />
        <br /><br />
        
        <input 
          type="number" 
          step="0.01"
          placeholder="Prix vente" 
          value={prix_vente} 
          onChange={(e) => setPrixVente(e.target.value)} 
        />
        <br /><br />
        
        <input 
          type="number" 
          placeholder="Quantité stock" 
          value={quantite_stock} 
          onChange={(e) => setQuantiteStock(e.target.value)} 
        />
        <br /><br />
        
        <button type="submit" disabled={loading}>
          {loading ? "Enregistrement..." : "Enregistrer"}
        </button>
        {" "}
        <button type="button" onClick={() => navigate("/produits")}>
          Annuler
        </button>
      </form>
    </div>
  );
}