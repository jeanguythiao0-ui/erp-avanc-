import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api"

export default function VenteDetail() {
  const { id } = useParams();
  const [vente, setVente] = useState(null);

  useEffect(() => {
    const fetchVente = async () => {
      try {
        const res = await API.get(`/ventes/${id}/`);
        setVente(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchVente();
  }, [id]); // id est la seule dépendance nécessaire

  if (!vente) return <p>Chargement...</p>;

  return (
    <div style={{ padding: 20 }}>
      <h2>Détails Vente</h2>
      <p><b>ID :</b> {vente.id}</p>
      <p><b>Produit :</b> {vente.produit}</p>
      <p><b>Quantité :</b> {vente.quantite}</p>
      <p><b>Prix :</b> {vente.prix}</p>
    </div>
  );
}
