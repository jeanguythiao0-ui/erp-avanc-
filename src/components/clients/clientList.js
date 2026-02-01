import React, { useEffect, useState } from "react";
import API from "../../api";
import { Link } from "react-router-dom";

export default function ClientList() {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    API.get("/clients/")
      .then((res) => {
        setClients(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Erreur lors du chargement des clients");
        setLoading(false);
      });
  }, []);

  if (loading) return <div style={{ padding: 20 }}>Chargement...</div>;
  if (error) return <div style={{ padding: 20, color: "red" }}>{error}</div>;

  return (
    <div style={{ padding: 20 }}>
      <h2>Liste des Clients</h2>
      
      <Link to="/clients/new">
        <button>+ Ajouter un Client</button>
      </Link>

      {clients.length === 0 ? (
        <p>Aucun client disponible.</p>
      ) : (
        <ul>
          {clients.map((client) => (
            <li key={client.id}>
              <Link to={`/clients/${client.id}`}>
                {client.nom} - {client.email} - {client.telephone}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}