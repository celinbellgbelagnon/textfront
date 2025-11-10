import React, { useState } from "react";
import styles from "./AdminHome.module.css";

// ✅ Créons des composants simples pour chaque onglet
const Articles = () => (
  <div>
    <h2>Gestion des Articles</h2>
    <p>Ici, l’administrateur peut ajouter, modifier ou supprimer des articles.</p>
  </div>
);

const Users = () => (
  <div>
    <h2>Gestion des Utilisateurs</h2>
    <p>Ici, l’administrateur peut gérer les comptes utilisateurs.</p>
  </div>
);

const Orders = () => (
  <div>
    <h2>Gestion des Commandes</h2>
    <p>Ici, l’administrateur peut visualiser et suivre les commandes.</p>
  </div>
);

const Settings = () => (
  <div>
    <h2>Paramètres du Système</h2>
    <p>Ici, l’administrateur peut configurer les paramètres du site.</p>
  </div>
);

const AdminHome = () => {
  const [activeTab, setActiveTab] = useState("articles");

  const renderTab = () => {
    switch (activeTab) {
      case "articles":
        return <Articles />;
      case "users":
        return <Users />;
      case "orders":
        return <Orders />;
      case "settings":
        return <Settings />;
      default:
        return <Articles />;
    }
  };

  return (
    <div className={styles.dashboard}>
      <nav className={styles.sidebar}>
        <h2>Admin Dashboard</h2>
        <ul>
          <li
            className={activeTab === "articles" ? styles.active : ""}
            onClick={() => setActiveTab("articles")}
          >
            Articles
          </li>
          <li
            className={activeTab === "users" ? styles.active : ""}
            onClick={() => setActiveTab("users")}
          >
            Utilisateurs
          </li>
          <li
            className={activeTab === "orders" ? styles.active : ""}
            onClick={() => setActiveTab("orders")}
          >
            Commandes
          </li>
          <li
            className={activeTab === "settings" ? styles.active : ""}
            onClick={() => setActiveTab("settings")}
          >
            Paramètres
          </li>
        </ul>
      </nav>

      <main className={styles.content}>
        {renderTab()}
      </main>
    </div>
  );
};

export default AdminHome;
