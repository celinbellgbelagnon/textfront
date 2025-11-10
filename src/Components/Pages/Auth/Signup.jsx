// src/pages/AdminSignup.jsx
import React, { useState } from "react";
import axios from "axios";
import styles from "./Signup.module.css";

const Signup = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/admin/register", {
        username,
        email,
        password,
      });
      alert("✅ Admin créé avec succès !");
      setUsername("");
      setEmail("");
      setPassword("");
    } catch (error) {
      console.error(error);
      alert("❌ Erreur lors de la création de l'admin");
    }
  };

  return (
    <div className={styles.container}>
      <h2>Créer un compte administrateur</h2>
      <form onSubmit={handleSignup} className={styles.form}>
        <input
          type="text"
          placeholder="Nom d'utilisateur"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Mot de passe"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Créer</button>
      </form>
    </div>
  );
};

export default Signup;
