import React, { useEffect, useState } from "react";
import API from "../../api";
import { useNavigate } from "react-router-dom";

export default function VenteForm() {
  const navigate = useNavigate();

  const [clients, setClients] = useState([]);
  const [produits, setProduits] = useState([]);

  const [client, setClient] = useState("");
  const [produit, setProduit] = useState("");
  const [quantite, setQuantite] = useState("");
  const [prix_total, setPrixTotal] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [c, p] = await Promise.all([
          API.get("/clients/"),
          API.get("/produits/")
        ]);
        setClients(c.data);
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
      if (selectedProduct && selectedProduct.prix_vente) {
        setPrixTotal((selectedProduct.prix_vente * parseInt(quantite)).toFixed(2));
      }
    }
  }, [produit, quantite, produits]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Validation
    if (!client || !produit || !quantite) {
      setError("Veuillez remplir tous les champs obligatoires");
      setLoading(false);
      return;
    }

    // Vérification du stock
    const selectedProduct = produits.find(p => p.id === parseInt(produit));
    if (selectedProduct && parseInt(quantite) > selectedProduct.quantite_stock) {
      setError(`Stock insuffisant ! Disponible: ${selectedProduct.quantite_stock} unités`);
      setLoading(false);
      return;
    }

    try {
      await API.post("/ventes/", {
        client: parseInt(client),
        produit: parseInt(produit),
        quantite: parseInt(quantite),
        prix_total: parseFloat(prix_total) || 0,
      });
      navigate("/ventes");
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.detail || 
        err.response?.data?.non_field_errors?.[0] ||
        "Erreur lors de l'ajout de la vente"
      );
      setLoading(false);
    }
  };

  if (loadingData) return <div style={{ padding: 20 }}>Chargement des données...</div>;

  return (
    <div style={{ padding: 20 }}>
      <h2>Ajouter Vente</h2>

      {error && <div style={{ color: "red", marginBottom: 15 }}>{error}</div>}

      <form onSubmit={handleSubmit}>
        <label>Client *</label><br />
        <select 
          value={client} 
          onChange={(e) => setClient(e.target.value)}
          required
        >
          <option value="">-- Choisir un client --</option>
          {clients.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nom} - {c.telephone}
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
              {p.nom} - {p.prix_vente} FCFA (Stock: {p.quantite_stock})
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
        <button type="button" onClick={() => navigate("/ventes")}>
          Annuler
        </button>
      </form>
    </div>
  );
}