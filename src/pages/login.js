import React, { useState } from "react";
import API from "../api"
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // IMPORTANT : /token/ accepte POST uniquement
      const res = await API.post("/token/", {
        username: username.trim(),
        password,
      });

      const { access, refresh } = res.data;

      // Sauvegarde tokens
      localStorage.setItem("access_token", access);
      localStorage.setItem("refresh_token", refresh);

      // Redirection
      navigate("/dashboard", { replace: true });

    } catch (err) {
      // Erreurs détaillées
      if (err.response) {
        // Le serveur répond mais erreur
        if (err.response.status === 401) {
          setError("Nom d'utilisateur ou mot de passe incorrect.");
        } else if (err.response.status === 400) {
          setError("Veuillez remplir tous les champs.");
        } else {
          setError("Erreur serveur. Réessayez plus tard.");
        }
      } else {
        // Le serveur ne répond pas (backend off)
        setError("Impossible de contacter le serveur. Vérifie Django (8000).");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Connexion</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nom d'utilisateur"
          value={username}
          onChange={(e) => {
            setUsername(e.target.value);
            setError("");
          }}
        />
        <br /><br />

        <input
          type="password"
          placeholder="Mot de passe"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setError("");
          }}
        />
        <br /><br />

        <button type="submit" disabled={loading}>
          {loading ? "Connexion..." : "Se connecter"}
        </button>
      </form>

      {error && <p style={{ color: "red", marginTop: 15 }}>{error}</p>}
    </div>
  );
}
