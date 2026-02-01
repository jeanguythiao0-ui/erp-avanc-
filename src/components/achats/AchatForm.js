import React, { useEffect, useState } from "react";
import API from "../../api";
import { useNavigate } from "react-router-dom";

export default function AchatForm() {
  const navigate = useNavigate();

  const [fournisseurs, setFournisseurs] = useState([]);
  const [produits, setProduits] = useState([]);

  const [fournisseur, setFournisseur] = useState("");
  const [produit, setProduit] = useState("");
  const [quantite, setQuantite] = useState("");
  const [prix_total, setPrixTotal] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [f, p] = await Promise.all([
          API.get("/fournisseurs/"),
          API.get("/produits/")
        ]);
        setFournisseurs(f.data);
        setProduits(p.data);
        setLoadingData(false);
      } catch (err) {
        console.error(err);
        setError("Erreur lors du chargement des données");
        setLoadingData(false);
      }
    };
    fetchData();
  }, []);

  // Auto-calcul du prix total quand produit et quantité changent
  useEffect(() => {
    if (produit && quantite) {
      const selectedProduct = produits.find(p => p.id === parseInt(produit));
      if (selectedProduct && selectedProduct.prix_achat) {
        setPrixTotal((selectedProduct.prix_achat * parseInt(quantite)).toFixed(2));
      }
    }
  }, [produit, quantite, produits]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Validation
    if (!fournisseur || !produit || !quantite) {
      setError("Veuillez remplir tous les champs obligatoires");
      setLoading(false);
      return;
    }

    try {
      await API.post("/achats/", {
        fournisseur: parseInt(fournisseur),
        produit: parseInt(produit),
        quantite: parseInt(quantite),
        prix_total: parseFloat(prix_total) || 0,
      });
      navigate("/achats");
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.detail || 
        "Erreur lors de l'ajout de l'achat"
      );
      setLoading(false);
    }
  };

  if (loadingData) return <div style={{ padding: 20 }}>Chargement des données...</div>;

  return (
    <div style={{ padding: 20 }}>
      <h2>Ajouter Achat</h2>

      {error && <div style={{ color: "red", marginBottom: 15 }}>{error}</div>}

      <form onSubmit={handleSubmit}>
        <label>Fournisseur *</label><br />
        <select 
          value={fournisseur} 
          onChange={(e) => setFournisseur(e.target.value)}
          required
        >
          <option value="">-- Choisir un fournisseur --</option>
          {fournisseurs.map((f) => (
            <option key={f.id} value={f.id}>
              {f.nom} - {f.telephone}
            </option>
          ))}
        </select>

        <br /><br />

        <label>Produit *</label><br />
        <select 
          value={produit} 
          onChange={(e) => setProduit(e.target.value)}
          required
        >
          <option value="">-- Choisir un produit --</option>
          {produits.map((p) => (
            <option key={p.id} value={p.id}>
              {p.nom} - {p.prix_achat} FCFA
            </option>
          ))}
        </select>

        <br /><br />

        <label>Quantité *</label><br />
        <input
          type="number"
          min="1"
          placeholder="Quantité"
          value={quantite}
          onChange={(e) => setQuantite(e.target.value)}
          required
        />

        <br /><br />

        <label>Prix total (auto-calculé)</label><br />
        <input
          type="number"
          step="0.01"
          placeholder="Prix total"
          value={prix_total}
          onChange={(e) => setPrixTotal(e.target.value)}
          readOnly
        />
        <small> FCFA</small>

        <br /><br />

        <button type="submit" disabled={loading}>
          {loading ? "Enregistrement..." : "Enregistrer"}
        </button>
        {" "}
        <button type="button" onClick={() => navigate("/achats")}>
          Annuler
        </button>
      </form>
    </div>
  );
}