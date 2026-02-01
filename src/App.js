import React from "react";
import { Routes, Route } from "react-router-dom";

import Login from "./pages/login";
import Dashboard from "./pages/dashboard";  // ✅ minuscule
import NotFound from "./pages/notFound";    // ✅ minuscule

import PrivateRoute from "./components/PrivateRoute";

// Clients
import ClientList from "./components/clients/clientList";
import ClientForm from "./components/clients/clientForm";
import ClientDetail from "./components/clients/clientDetail";

// Fournisseurs
import FournisseurList from "./components/fournisseurs/FournisseurList";
import FournisseurForm from "./components/fournisseurs/FournisseurForm";
import FournisseurDetail from "./components/fournisseurs/FournisseurDetail";

// Achats
import AchatList from "./components/achats/AchatList";
import AchatForm from "./components/achats/AchatForm";
import AchatDetail from "./components/achats/AchatDetail";

// Ventes
import VenteList from "./components/ventes/VenteList";
import VenteForm from "./components/ventes/VenteForm";
import VenteDetail from "./components/ventes/VenteDetail";

// Produits
import ProduitList from "./components/produits/ProduitList";
import ProduitForm from "./components/produits/ProduitForm";
import ProduitDetail from "./components/produits/ProduitDetail";

function App() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<Login />} />

      {/* Protected */}
      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        }
      />

      {/* Clients */}
      <Route path="/clients" element={<PrivateRoute><ClientList /></PrivateRoute>} />
      <Route path="/clients/new" element={<PrivateRoute><ClientForm /></PrivateRoute>} />
      <Route path="/clients/:id" element={<PrivateRoute><ClientDetail /></PrivateRoute>} />

      {/* Fournisseurs */}
      <Route path="/fournisseurs" element={<PrivateRoute><FournisseurList /></PrivateRoute>} />
      <Route path="/fournisseurs/new" element={<PrivateRoute><FournisseurForm /></PrivateRoute>} />
      <Route path="/fournisseurs/:id" element={<PrivateRoute><FournisseurDetail /></PrivateRoute>} />

      {/* Achats */}
      <Route path="/achats" element={<PrivateRoute><AchatList /></PrivateRoute>} />
      <Route path="/achats/new" element={<PrivateRoute><AchatForm /></PrivateRoute>} />
      <Route path="/achats/:id" element={<PrivateRoute><AchatDetail /></PrivateRoute>} />

      {/* Ventes */}
      <Route path="/ventes" element={<PrivateRoute><VenteList /></PrivateRoute>} />
      <Route path="/ventes/new" element={<PrivateRoute><VenteForm /></PrivateRoute>} />
      <Route path="/ventes/:id" element={<PrivateRoute><VenteDetail /></PrivateRoute>} />

      {/* Produits */}
      <Route path="/produits" element={<PrivateRoute><ProduitList /></PrivateRoute>} />
      <Route path="/produits/new" element={<PrivateRoute><ProduitForm /></PrivateRoute>} />
      <Route path="/produits/:id" element={<PrivateRoute><ProduitDetail /></PrivateRoute>} />

      {/* NotFound */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;